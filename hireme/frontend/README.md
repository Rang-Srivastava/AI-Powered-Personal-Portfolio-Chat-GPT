# HireMe AI frontend

This React/Vite app runs independently of the Python backend. It uses the
existing `POST /chat` endpoint through a Vite development proxy.

## Run locally

1. Install Node.js (which includes npm). Copy `.env.example` to `.env` and set
   `VITE_BACKEND_URL` to the URL where
   the FastAPI app is listening. The default is `http://127.0.0.1:8000`.
2. From this folder, install and start the frontend:

   ```powershell
   npm install
   npm run dev
   ```

3. Open the local URL printed by Vite.

Start the backend separately using your existing setup. The backend resolves
`resume.pdf` relative to its source file by default, so its working directory
does not affect resume loading. Since the PDF is intentionally excluded from
Git, configure `RESUME_PATH` on Render to point to a privately provisioned
resume file. The development proxy forwards `/api/chat` to the backend's
`/chat` route, avoiding a backend CORS change. For production, the Vercel
rewrite forwards `/api/chat` to the FastAPI `/chat` route.

## Conversation history and continuity

The browser stores at most the two most recently used conversations in
`localStorage`, including their user and assistant messages. Each conversation
has a separate frontend ID; IDs and history are not sent as separate API
fields because the existing backend accepts only `{ "question": "..." }`.
Instead, the frontend places the complete active conversation transcript in
that `question` string on every request. This gives the stateless endpoint
context without modifying the backend or adding database storage. History is
local to the current browser and is not synchronized across devices.

The Vercel rewrite in `vercel.json` forwards production `/api/chat` requests to
the Render backend's existing `/chat` endpoint. The backend response is read
from its existing `{ "answer": "..." }` field.
