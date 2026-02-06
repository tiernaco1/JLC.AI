# JLC.AI

AI-powered maths worksheet generator for the Irish Junior Certificate and Leaving Certificate.

## Features

- Generate worksheets on any JC/LC maths topic
- Three difficulty levels (Easy, Medium, Hard)
- Proper maths notation rendered with KaTeX
- Print-ready layout with answer key toggle
- SEC syllabus-aligned topic presets

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your OpenAI API key

Copy the example env file and add your key:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and replace `sk-your-key-here` with your actual OpenAI API key from https://platform.openai.com/api-keys

### 3. Run the development server

```bash
npm run dev
```

Open http://localhost:3000 to use the app.

## Deploying to Vercel

1. Push this repo to GitHub
2. Go to https://vercel.com and import the repository
3. Add `OPENAI_API_KEY` as an environment variable in the Vercel dashboard
4. Deploy

## Tech Stack

- **Next.js 16** — React framework with App Router
- **Tailwind CSS v4** — Styling
- **OpenAI API** (GPT-4o-mini) — Worksheet generation
- **KaTeX** — Maths rendering
- **TypeScript** — Type safety
