# Interview Prep — Environment Check

Verify your development environment works with our tech stack **before** the interview.

This repo uses the same technologies as the interview project (Node, Express, React, SQLite, TypeScript) but with a trivial "Hello, World!" app.

## Prerequisites

- **Node.js v18+** (v20 LTS recommended)
- **npm** (included with Node.js)

## Setup

Clone the repo using your preferred approach. One typical way is 
```bash
git clone https://github.com/mablhq-public/mabl-interview-prep.git
```

Build and run the app.
```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. You should see **"Hello, World!"** displayed on the page.

## Verify

- Frontend: [http://localhost:5173](http://localhost:5173) — shows "Hello, World!"
- API health check: [http://localhost:3001/api/health](http://localhost:3001/api/health) — returns `{"status":"ok"}`
- API message: [http://localhost:3001/api/message](http://localhost:3001/api/message) — returns `{"message":"Hello, World!"}`

## Run Tests

```bash
npm test
```

## Troubleshooting

- **`node: command not found`** — Install Node.js from [nodejs.org](https://nodejs.org/)
- **Wrong Node version** — Run `node --version` and ensure it's v18 or higher
- **Port 3001 already in use** — Stop whatever is using that port, or set `PORT=3002` before running
- **Port 5173 already in use** — Stop whatever is using that port; Vite will suggest an alternative
- **`npm install` fails with native module errors** — You may need build tools installed (Xcode CLI tools on macOS, build-essential on Linux)
