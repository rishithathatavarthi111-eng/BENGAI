// Vercel serverless endpoint: parallel Gemini research agents + evidence synthesis.
// Set GEMINI_API_KEY in Vercel Project Settings > Environment Variables.
const MODEL = process.env.GEMINI_RESEARCH_MODEL || "gemini-3.5-flash-lite";

function extractText(payload) {
  return (payload.candidates || [])
    .flatMap(candidate => candidate.content && candidate.content.parts || [])
    .map(part => part.text || "")
    .filter(Boolean)
    .join("\n");
}

function extractSources(payload) {
  const chunks = (payload.candidates || [])
    .flatMap(candidate => candidate.groundingMetadata && candidate.groundingMetadata.groundingChunks || []);
  const sources = [];
  for (const chunk of chunks) {
    const web = chunk.web || {};
    if (web.uri) sources.push({ title: web.title || web.uri, url: web.uri });
  }
  return sources;
}

async function askGemini(apiKey, name, role, question, useSearch = true) {
  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{
            text: "You are " + name + ", a specialist research agent. Role: " + role +
              ". Investigate the user's question carefully. Prioritize primary sources, official publications, peer-reviewed work and reputable institutions. Separate verified facts from interpretation, include dates and caveats, identify uncertainty, and never invent sources. Write substantive, clearly structured findings."
          }]
        },
        contents: [{ role: "user", parts: [{ text: question }] }],
        ...(useSearch ? { tools: [{ google_search: {} }] } : {}),
        generationConfig: { temperature: 0.3, maxOutputTokens: 5000 }
      })
    }
  );
  const data = await response.json();
  if (!response.ok) {
    const message = data && data.error && data.error.message;
    throw new Error(message || (name + " request failed."));
  }
  const findings = extractText(data);
  if (!findings) throw new Error(name + " returned no findings.");
  return { name, findings, sources: extractSources(data) };
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "Gemini research is not connected yet. Add GEMINI_API_KEY to the Vercel project Environment Variables, then redeploy. Keep the key private."
    });
  }

  const question = req.body && req.body.question;
  if (typeof question !== "string" || question.trim().length < 8) {
    return res.status(400).json({ error: "Enter a research question with at least 8 characters." });
  }
  if (question.length > 3000) {
    return res.status(400).json({ error: "Please keep the research question under 3,000 characters." });
  }

  try {
    const roles = [
      ["Lead Researcher", "Find current background, important developments, definitions and primary evidence."],
      ["Evidence Analyst", "Independently examine evidence quality, limitations, counterarguments, risks and conflicting findings."],
      ["Data Analyst", "Identify relevant quantitative evidence, explain what the data supports, and note gaps or limitations."]
    ];

    const agents = await Promise.all(
      roles.map(([name, role]) => askGemini(apiKey, name, role, question.trim(), true))
    );

    const synthesisPrompt =
      "Research question: " + question.trim() +
      "\n\n" + agents.map(agent => agent.name + " findings:\n" + agent.findings).join("\n\n---\n\n") +
      "\n\nAs Research Director, synthesize the three independent reports. Do not invent facts or citations. " +
      "Highlight agreement, disagreement, evidence quality, limitations and remaining uncertainty. " +
      "Return valid JSON only with keys summary (2-4 sentences), conclusion (balanced direct answer), and report_title (short string).";

    const synthesisAgent = await askGemini(
      apiKey,
      "Research Director",
      "Synthesize independent research into a balanced final report.",
      synthesisPrompt,
      false
    );

    let synthesis;
    try {
      const cleaned = synthesisAgent.findings.replace(/^\`\`\`(?:json)?\s*/i, "").replace(/\s*\`\`\`$/, "");
      synthesis = JSON.parse(cleaned);
    } catch {
      synthesis = {
        summary: "The research agents completed their independent reviews. See their findings and conclusion below.",
        conclusion: synthesisAgent.findings,
        report_title: "Research report"
      };
    }

    const sources = [];
    const seen = new Set();
    for (const agent of agents) {
      for (const source of agent.sources) {
        if (!seen.has(source.url)) {
          seen.add(source.url);
          sources.push(source);
        }
      }
    }

    return res.status(200).json({
      reportTitle: String(synthesis.report_title || "Research report").slice(0, 140),
      summary: String(synthesis.summary || ""),
      conclusion: String(synthesis.conclusion || ""),
      agents: agents.map(({ name, findings }) => ({ name, findings })),
      sources: sources.slice(0, 30)
    });
  } catch (error) {
    return res.status(502).json({
      error: error.message || "Research service is temporarily unavailable. Please try again."
    });
  }
};

// Allow time for parallel web research and final synthesis.
module.exports.config = { maxDuration: 60 };
