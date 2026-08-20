# Evidence-first triage starter

A dependency-free Node starter that turns **named, approved issue notes** into a reviewable triage brief. It produces evidence with source labels, open questions, a human-approval stop, and a recovery path. It does not create tickets, send messages, or modify external systems.

## Run locally

```bash
npm run demo
npm start
```

Open `http://localhost:3000`, paste approved notes, and generate a brief. The API endpoint is `POST /api/triage`; a health check is available at `GET /health`.

## Deploy

This project has no runtime dependencies. Deploy it to any Node 20 host with the start command `npm start`, or build the included Dockerfile:

```bash
docker build -t evidence-first-triage .
docker run -p 3000:3000 evidence-first-triage
```

## Contract

The result includes `goal`, `evidence`, `proposed_triage`, `open_questions`, `human_approval_required`, and `recovery_path`. Keep the input JSON with the generated brief so another reviewer can reconstruct the recommendation.
