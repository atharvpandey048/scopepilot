# ScopePilot

ScopePilot turns an early product idea into a practical project scope. Describe
what you want to build, clarify the most important decisions, and get a
shareable plan with goals, prioritized features, assumptions, risks, and phases.

The interface uses a warm ivory, charcoal, and antique-gold theme and adapts to
desktop and mobile screens.

## Features

- Guided idea intake with example prompts.
- Requirements questions ranked by impact, with suggested answers, custom
  answers, skip, and back controls, plus a weighted Scope Clarity Score and a
  “Why this matters” explanation for each decision.
- An API-free “Try demo” walkthrough with prepared answers and scope output.
- Automatic sample-data fallbacks when Gemini requests fail, with one retry
  after a one-second delay.
- Generated scope document with Overview, Features, Assumptions, Risks, and
  Phases sections.
- Copy the scope as Markdown or use the browser print dialog to save it as PDF.
- Gemini-powered analysis, question selection, and scope generation.
- Responsive layouts and keyboard-accessible controls.

## Requirements

- Node.js 20.9 or later and npm.
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

## Getting started

1. Clone the repository and enter its folder:

   ```powershell
   git clone https://github.com/atharvpandey048/scopepilot.git
   cd scopepilot
   ```

2. Install dependencies:

   ```powershell
   npm install
   ```

3. Create `.env.local` in the project root and add your key:

   ```env
   GEMINI_API_KEY=your_google_ai_studio_key
   ```

4. Start the development server:

   ```powershell
   npm run dev
   ```

   On Windows, you can also double-click `run-scopepilot.bat`.

5. Open [http://localhost:3000](http://localhost:3000).

The server reads `GEMINI_API_KEY` from `.env.local`. Restart the server after
adding or changing the key. The Gemini model is configured in `src/lib/ai.ts`.

## API rate limiting

`POST /api/scope` allows up to 20 requests per client IP in a 15-minute window.
This in-memory limit is per server process, so production deployments with
multiple or serverless instances should use a shared rate limiter and provider
spending limits. Deploy behind a trusted proxy that sets the client IP headers.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## How the API flow works

The browser sends requests to `POST /api/scope`. The `stage` selects one of
three operations:

1. `analyze` extracts known requirements and identifies decisions to clarify.
2. `next` selects the next valuable question based on previous answers.
3. `finalize` turns the idea and collected answers into a scope document.

Gemini requests and the API key stay on the server. The key is never sent to the
browser.

## Project structure

```text
src/
  app/
    api/scope/       Scope generation endpoint
    scope/           Intake, questions, and results route
    page.tsx         Landing page
    globals.css      Ivory-and-gold theme and global styles
  components/
    scope/           Intake, question card, and scope document
    ui/              shadcn/ui primitives
  lib/
    ai.ts            Gemini integration
    demo.ts          Prepared demo and API fallback data
    types.ts         Shared workflow and document types
  store/
    useScope.ts      Zustand workflow state
```

## Keep credentials private

- Store your real key only in `.env.local`.
- `.env.local` is ignored by Git; do not remove that ignore rule.
- Never commit, paste into an issue, or share your API key.
- Never prefix the key with `NEXT_PUBLIC_`; that would expose it to browsers.
- `.env.example` contains no real credentials.

If a key has been exposed, revoke it in Google AI Studio and create a
replacement.

## Troubleshooting

- **Missing `GEMINI_API_KEY`:** Confirm `.env.local` is in the project root and
  restart the development server.
- **Gemini model/API error:** Check the model configured in `src/lib/ai.ts`,
  your API key, and the model availability and quota for your Google AI Studio
  account.
- **Port 3000 is busy:** Stop the other development server or use the port
  printed by Next.js when it starts.
