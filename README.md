# AutoDev AI — Autonomous Software Studio

A responsive dashboard concept for coordinating specialist AI agents across the software development lifecycle.

## Included experience
- Overview dashboard with project metrics, activity feed and task progress
- Isometric-style virtual software office
- Agent directory with roles and statuses
- Task board with To do, In progress and Completed columns
- Workflow visualization from requirements to delivery
- Agent communication feed
- Code preview, sample testing center, files, analytics and settings
- Responsive layout for desktop, tablet and mobile

## Run locally
This is a static front-end prototype. Open `index.html` in a browser, or run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Important implementation note
The current release is a front-end prototype. The displayed activity, project metrics, agents, sample test results and workflow are illustrative demo data; they are not connected to live language models, code execution, a database, or real agent-to-agent messaging.

To turn this into a production multi-agent platform, add an authenticated API service (for example FastAPI), persistent storage, an agent orchestration runtime, WebSocket event delivery, and isolated execution environments for generated code. Keep deployment and destructive actions behind explicit human approval. Never run generated or untrusted code directly on the application host.

## Deployment
The repository is configured for Vercel static hosting. Connect the GitHub repository to Vercel and deploy the `main` branch.


## Multi-agent research studio
- Three independent specialist agents run parallel web research using the OpenAI Responses API web search tool.
- A Research Director synthesizes the reports into a summary and balanced conclusion.
- Source links are collected from web-search citations and shown in the report.
- Research requests are handled by the serverless endpoint at `/api/research`; the browser never receives the API key.

## Connect the AI provider
1. In Vercel, open the `bengai` project and go to **Settings → Environment Variables**.
2. Add `OPENAI_API_KEY` with your own API key. Select Production (and Preview if desired), then save.
3. Redeploy the latest commit so the serverless endpoint receives the variable.
4. Never paste the key into `app.js`, `index.html`, GitHub source files, or a public message.

The research endpoint uses the Responses API with the hosted `web_search` tool. Each research run makes three parallel research calls and one synthesis call, so API usage and charges depend on the model and search activity. Keep research questions focused.
