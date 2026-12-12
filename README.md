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
