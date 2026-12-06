# ScopePilot

ScopePilot turns an early product idea into a focused project scope. Describe
what you want to build, answer a few high-impact questions, and get a
shareable plan with goals, prioritized features, assumptions, risks, and phases.

The interface uses a warm ivory, charcoal, and antique-gold visual theme and
works across desktop and mobile.

## Features

- Idea intake with example prompts and clear analysis feedback.
- Guided requirements questions ranked by impact, with suggested answers,
  custom answers, skip, and back controls.
- Generated scope document with Overview, Features, Assumptions, Risks, and
  Phases sections.
- Copy the scope as Markdown or use the browser print dialog to save it as PDF.
- Gemini-powered analysis, question selection, and scope generation.
- Responsive layouts and keyboard-accessible controls.

## Requirements

- Node.js 20 or later with npm.
- A Google Gemini API key from
  [Google AI Studio](https://aistudio.google.com/app/apikey).

## Setup

1. Clone the repository and open its directory:

   ```powershell
   git clone https://github.com/<your-account>/scopepilot.git
   cd scopepilot
   ```

2. Install dependencies:

   ```powershell
   npm install
   ```

3. Create a local environment file from the safe template:

   ```powershell
   Copy-Item .env.example .env.local
   ```

4. Open `.env.local` and replace the placeholder with your Gemini API key:

   ```env
   GEMINI_API_KEY=your_google_ai_studio_key
   ```

5. Start the development server:

   ```powershell
   npm run dev
   ```

   On Windows, you can alternatively double-click `run-scopepilot.bat`.

6. Visit [http://localhost:3000](http://localhost:3000).

The server reads `GEMINI_API_KEY` from `.env.local`. Restart it after changing
the key. The Gemini model is configured in `src/lib/ai.ts`.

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

Gemini calls and the API key stay on the server; the key is never sent to the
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
    types.ts         Shared workflow and document types
  store/
    useScope.ts      Zustand workflow state
```

## Keep credentials private

- Put your real key only in `.env.local`.
- `.env.local` is ignored by Git; do not remove that ignore rule.
- Never commit, paste into an issue, or share your API key.
- Never prefix the key with `NEXT_PUBLIC_`; that would expose it to browsers.
- `.env.example` contains only a placeholder and is safe to commit.

If a key has been exposed, revoke it in Google AI Studio and create a
replacement.

## Troubleshooting

- **Missing `GEMINI_API_KEY`:** Confirm `.env.local` is in the project root and
  restart the dev server.
- **Gemini model/API error:** Check the model configured in `src/lib/ai.ts`,
  your API key, and the model availability and quota for your Google AI Studio
  account.
- **Port 3000 is busy:** Stop the other development server or use the port
  printed by Next.js when it starts.
