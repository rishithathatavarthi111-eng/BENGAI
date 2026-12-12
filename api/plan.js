// Vercel serverless endpoint: the secret is read only on the server.
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: "AI is not connected yet. Add OPENAI_API_KEY in the Vercel project Environment Variables, then redeploy." });
  const { name, brief } = req.body || {};
  if (typeof name !== "string" || typeof brief !== "string" || !name.trim() || !brief.trim()) {
    return res.status(400).json({ error: "A project name and description are required." });
  }
  if (name.length > 100 || brief.length > 6000) return res.status(400).json({ error: "Please shorten the project details and try again." });
  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-6.2-astra",
        instructions: "You are the Manager Agent in AutoDev AI. Turn a software project brief into a practical first-pass plan. Return ONLY valid JSON with keys summary (string) and tasks (array). Each task must have title, description, and agent. Use agent roles from Manager Agent, Architect Agent, UI / UX Agent, Frontend Agent, Backend Agent, QA Agent, Debugging Agent, Documentation Agent. Produce 5 to 8 small, reviewable tasks. Do not claim code was written, tests were run, or deployment happened. Do not request secrets.",
        input: "Project name: " + name.trim() + "\nProject brief: " + brief.trim()
      })
    });
    const payload = await upstream.json();
    if (!upstream.ok) {
      const message = payload && payload.error && payload.error.message;
      return res.status(upstream.status >= 500 ? 502 : upstream.status).json({ error: message || "The AI provider request failed." });
    }
    const output = (payload.output || []).flatMap(item => item.content || []).filter(item => item.type === "output_text").map(item => item.text).join("\n");
    if (!output) return res.status(502).json({ error: "The AI returned an empty plan. Please try again." });
    return res.status(200).json({ plan: output });
  } catch (error) {
    return res.status(502).json({ error: "Could not reach the AI service. Please try again." });
  }
};
