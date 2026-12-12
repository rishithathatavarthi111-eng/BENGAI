// Vercel serverless endpoint: one-call Gemini research team.
// Free-tier friendly: no Google Search grounding and one model request per research run.
// Set GEMINI_API_KEY in Vercel Project Settings > Environment Variables.
const MODEL = process.env.GEMINI_RESEARCH_MODEL || "gemini-3.5-flash-lite";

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

  const prompt = [
    "Act as a coordinated academic research office. Answer the user's research question using your available knowledge.",
    "Produce three clearly distinct specialist perspectives:",
    "1. Lead Researcher: background, key concepts, context and important developments.",
    "2. Evidence Analyst: strength of evidence, competing explanations, limitations, ethical concerns and uncertainty.",
    "3. Data Analyst: relevant quantitative patterns or measurements when known; do not invent statistics.",
    "Then act as Research Director and write a balanced summary and direct conclusion integrating the three perspectives.",
    "Be accurate and explicit about knowledge limits. Do not claim to have browsed the web, checked current sources, or verified live facts.",
    "Do not invent citations, URLs, statistics, quotations, studies or publication details. If current verification is needed, say so.",
    "Return JSON with exactly these keys: report_title (string), summary (string), conclusion (string), agents (array of objects with name and findings strings).",
    "Research question: " + question.trim()
  ].join("\n\n");

  try {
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
              text: "You are a careful research director coordinating specialist perspectives. Never fabricate evidence. Follow the requested JSON structure exactly."
            }]
          },
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.25,
            maxOutputTokens: 7000,
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: {
                report_title: { type: "STRING" },
                summary: { type: "STRING" },
                conclusion: { type: "STRING" },
                agents: {
                  type: "ARRAY",
                  items: {
                    type: "OBJECT",
                    properties: {
                      name: { type: "STRING" },
                      findings: { type: "STRING" }
                    },
                    required: ["name", "findings"]
                  }
                }
              },
              required: ["report_title", "summary", "conclusion", "agents"]
            }
          }
        })
      }
    );

    const data = await response.json();
    if (!response.ok) {
      const apiError = data && data.error || {};
      const details = (apiError.details || [])
        .map(item => item && item.reason ? item.reason : "")
        .filter(Boolean)
        .join(", ");
      if (response.status === 429 || apiError.status === "RESOURCE_EXHAUSTED") {
        return res.status(429).json({
          error: "Gemini quota is currently exhausted for this Google AI Studio project. The research code now uses one request and does not use Search grounding. Check the project's Usage and Rate Limits in Google AI Studio, then try again when the quota resets."
        });
      }
      return res.status(response.status >= 400 && response.status < 500 ? 400 : 502).json({
        error: apiError.message || "Gemini could not complete the research request.",
        details: details || undefined
      });
    }

    const text = (data.candidates || [])
      .flatMap(candidate => candidate.content && candidate.content.parts || [])
      .map(part => part.text || "")
      .filter(Boolean)
      .join("\n");
    if (!text) {
      return res.status(502).json({ error: "Gemini returned an empty research report. Please try again." });
    }

    let report;
    try {
      report = JSON.parse(text);
    } catch {
      return res.status(502).json({ error: "Gemini returned an unreadable report. Please try again." });
    }

    const agents = Array.isArray(report.agents) ? report.agents : [];
    return res.status(200).json({
      reportTitle: String(report.report_title || "Research report").slice(0, 140),
      summary: String(report.summary || ""),
      conclusion: String(report.conclusion || ""),
      agents: agents.slice(0, 3).map((agent, index) => ({
        name: String(agent.name || ["Lead Researcher", "Evidence Analyst", "Data Analyst"][index]),
        findings: String(agent.findings || "")
      })),
      sources: [],
      researchMode: "Gemini knowledge-based research; live web search is not enabled on this configuration."
    });
  } catch (error) {
    return res.status(502).json({
      error: error.message || "Research service is temporarily unavailable. Please try again."
    });
  }
};

module.exports.config = { maxDuration: 60 };
