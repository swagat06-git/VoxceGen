# VoxceGen Gnani.ai ? Voice Screening & Interview Platform

VoxceGen is an automated voice screening and candidate evaluation platform powered by **Gnani.ai** Speech AI (`prisma-v3.0` STT, `timbre-v3.0` TTS, `vachana-vc-v1` Voice Cloning, and `evon-v3.5` LLM), **Supabase** PostgreSQL, and **Clerk** authentication.

## Key Features

- **Custom & Document-Driven Interview Creation:** Generate tailored interview questions from job descriptions or uploaded PDF briefs/resumes.
- **Multilingual Voice Interviews:** Conduct adaptive browser voice interviews across English and Indic languages using Gnani Prisma STT, Evon LLM, and Timbre TTS.
- **Custom Voice Cloning:** Create bespoke interviewer personas with preset Timbre voices (`Shivani`, `Devansh`) or cloned speaker embeddings.
- **Automated Candidate Scoring:** Generate overall scores, communication ratings, sentiment analysis, and per-question summaries after call completion.
- **Organization Dashboard:** Track response metrics, filter candidates by status, customize interview branding, and share public candidate links (`/call/[interviewId]`).

## Initial Setup

1. Clone the repository and install dependencies:

```bash
yarn install
```

2. Copy the environment template:

```bash
cp .env.example .env
```

## Clerk Setup ([Clerk](https://clerk.com/))

Clerk protects the recruiter dashboard (`/dashboard`, `/interviews`) while keeping public candidate interview routes (`/call/*`) accessible without login.

1. Create an application in [Clerk Dashboard](https://dashboard.clerk.com/) and enable **Organizations**.
2. Populate `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, and Core 3 redirect variables (`NEXT_PUBLIC_CLERK_SIGN_UP_URL`, `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL`, `NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL`) in `.env`.

## Database Setup ([Supabase](https://supabase.com/))

1. Create a Supabase project and run [`supabase_schema.sql`](supabase_schema.sql) in the SQL Editor (includes voice cloning columns, foreign-key indexes, and Row Level Security).
2. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and server-only `SUPABASE_SERVICE_ROLE_KEY` to `.env`.

## Gnani.ai Setup ([Gnani.ai](https://www.gnani.ai/))

All Speech-to-Text, Text-to-Speech, Voice Cloning, question generation, and interview analytics run through Gnani Vachana APIs.

1. Generate an API key in the Gnani portal.
2. Add `GNANI_API_KEY` to `.env` (server-only; never prefixed with `NEXT_PUBLIC_`).

## Running Locally

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Verify lint and TypeScript before pushing:

```bash
yarn check:ci
npx tsc --noEmit
```

## Deploying on Vercel

1. Connect the repository to [Vercel](https://vercel.com/) with framework preset **Next.js**.
2. Configure all environment variables from `.env.example`, setting `NEXT_PUBLIC_LIVE_URL` and `NEXT_PUBLIC_SITE_URL` to your deployed domain (`https://<your-app>.vercel.app`).
3. Ensure Clerk Dashboard redirects and allowed origins match your Vercel domain.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

Licensed under the MIT License.
