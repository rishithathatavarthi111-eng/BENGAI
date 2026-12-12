// Vercel serverless endpoint: parallel research agents + evidence synthesis.
// Set OPENAI_API_KEY in Vercel Project Settings > Environment Variables.
const MODEL = process.env.OPENAI_RESEARCH_MODEL || "gpt-6.2-astra";
function extractText(payload) {
  return (payload.output || []).flatMap(item => item.content || [])
    .filter(item => item.type === "output_text")
    .map(item => item.text || "").join("\n");
}
function extractSources(payload) {
  const found = [];
  for (const item of payload.output || []) {
    for (const part of item.content || []) {
      for (const annotation of part.annotations || []) {
        if (annotation.type === "url_citation" && annotation.url) {
          found.push({ title: annotation.title || annotation.url, url: annotation.url });
        }
      }
    }
  }
  return found;
}
async function askAgent(apiKey, name, role, question) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      tools: [{ type: "web_search", search_context_size: "medium" }],
      tool_choice: "required",
      instructions: "You are " + name + ", a specialist research agent. Role: " + role +
        ". Research the user's question using web search. Prioritize primary sources, official publications, peer-reviewed work and reputable institutions. Separate verified facts from interpretation, include dates and caveats, and identify uncertainty. Do not invent sources or citations. Write concise but substantive findings with inline source citations.",
      input: question
    })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data && data.error && data.error.message || "A research agent request failed.");
  const findings = extractText(data);
  if (!findings) throw new Error("A research agent returned no findings.");
  return { name, findings, sources: extractSources(data) };
}
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: "AI research is not connected yet. Add OPENAI_API_KEY to the Vercel project Environment Variables, then redeploy. Do not put the key in website code." });
  const question = req.body && req.body.question;
  if (typeof question !== "string" || question.trim().length < 8) return res.status(400).json({ error: "Enter a research question with at least 8 characters." });
  if (question.length > 3000) return res.status(400).json({ error: "Please keep the research question under 3,000 characters." });
  try {
    const roles = [
      ["Lead Researcher", "Find current background, important developments, definitions and primary evidence."],
      ["Evidence Analyst", "Independently investigate evidence quality, limitations, counterarguments, risks and conflicting findings."],
      ["Synthesis Researcher", "Find independent expert perspectives, practical implications and unanswered questions."]
    ];
    const agents = await Promise.all(roles.map(([name, role]) => askAgent(apiKey, name, role, question.trim())));
    const synthesisResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        instructions: "You are the Research Director. Synthesize three independent research-agent reports into a clear, balanced research report. Do not invent facts or sources. Highlight agreements, disagreements, evidence limitations and what remains uncertain. Return only valid JSON with keys summary (2-4 sentences), conclusion (a balanced direct answer), and report_title (short string).",
        input: "Research question: " + question.trim() + "\n\n" + agents.map(a => a.name + " findings:\n" + a.findings).join("\n\n---\n\n")
      })
    });
    const finalData = await synthesisResponse.json();
    if (!synthesisResponse.ok) throw new Error(finalData && finalData.error && finalData.error.message || "Research synthesis failed.");
    const raw = extractText(finalData);
    let synthesis;
    try { synthesis = JSON.parse(raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "")); }
    catch { synthesis = { summary: "The research agents completed their independent reviews. See their findings and conclusion below.", conclusion: raw, report_title: "Research report" }; }
    const sources = [];
    const seen = new Set();
    for (const agent of agents) for (const source of agent.sources) {
      if (!seen.has(source.url)) { seen.add(source.url); sources.push(source); }
    }
    return res.status(200).json({
      reportTitle: String(synthesis.report_title || "Research report").slice(0, 140),
      summary: String(synthesis.summary || ""),
      conclusion: String(synthesis.conclusion || ""),
      agents: agents.map(({ name, findings }) => ({ name, findings })),
      sources: sources.slice(0, 30)
    });
  } catch (error) {
    return res.status(502).json({ error: error.message || "Research service is temporarily unavailable. Please try again." });
  }
};

// Allow time for parallel web research and the final synthesis request.
module.exports.config = { maxDuration: 60 };
