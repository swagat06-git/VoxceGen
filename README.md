# VoxceGen Gnani.ai — Voice Screening & Interview Platform

VoxceGen is an automated voice screening and candidate evaluation platform powered end-to-end by **Gnani.ai** Speech & Language AI (`prisma-v3.0` STT, `timbre-v3.0` TTS, `vachana-vc-v1` Voice Cloning, and `evon-v3.5` LLM), **Supabase** PostgreSQL, **Clerk** Core 3 authentication, and **Next.js 16** App Router.

---

## Key Features

- **Document & Prompt Question Generation:** Upload candidate resumes/JDs (`pdfjs-dist`) or enter role objectives to generate structured interview questions via Gnani `evon-v3.5`.
- **Multilingual Adaptive Voice Interviews:** Conduct live browser-based candidate interviews across English (`en-IN`), auto-detect (`indic-auto`), and 9 Indian languages (`hi-IN`, `bn-IN`, `ta-IN`, `te-IN`, `kn-IN`, `ml-IN`, `mr-IN`, `gu-IN`, `pa-IN`).
- **Gnani Timbre Voices & Voice Cloning:** Use preset Gnani Timbre personas (`Shivani`, `Devansh`, and 8 more voices) or clone a custom speaker embedding via `vachana-vc-v1`.
- **Automated Candidate Evaluation:** Score responses immediately on call completion with overall scores, communication ratings, sentiment breakdown, per-question Q&A summaries, and interview insights.
- **Organization Dashboard & Mobile Support:** Share public interview links (`/call/[interviewId]`), customize theme colors/branding, track candidate statuses, and manage interviews across desktop and mobile devices.

---

## System Architecture

```mermaid
flowchart LR
  subgraph Client["Browser (Desktop & Mobile)"]
    Recruiter["Recruiter UI (/dashboard, /interviews)"]
    Candidate["Candidate UI (/call/[interviewId])"]
    Mic["WavMicRecorder (16kHz PCM WAV, 25s chunks)"]
  end

  subgraph NextServer["Next.js 16 Server & Edge Proxy (Vercel)"]
    Proxy["Clerk Middleware (src/proxy.ts)"]
    Actions["PDF Action (src/actions/parse-pdf.ts)"]
    DbApi["/api/db/* (clients, interviewers, interviews, responses, feedback)"]
    VoiceApi["/api/gnani/* (stt, tts, voice-clone, interview-turn)"]
    EvalApi["/api/{register-call, get-call, create-*, generate-*}"]
  end

  subgraph External["Managed Services"]
    Clerk["Clerk Core 3 Auth & Orgs"]
    Gnani["Gnani.ai Vachana APIs (Prisma STT, Evon LLM, Timbre TTS, VC)"]
    Supabase["Supabase PostgreSQL (RLS Enabled)"]
  end

  Recruiter -->|Clerk Session| Proxy --> DbApi
  Recruiter -->|PDF Upload| Actions
  Candidate -->|Public /call Route| VoiceApi
  Candidate -->|Live Audio| Mic --> VoiceApi
  VoiceApi -->|STT / LLM / TTS / Clone| Gnani
  EvalApi -->|Questions / Scoring / Insights| Gnani
  DbApi & EvalApi -->|SUPABASE_SERVICE_ROLE_KEY| Supabase
  Proxy -->|Session Verification| Clerk
```

### 1. Authentication & Security Boundary
- **Clerk Core 3 (`@clerk/nextjs`):** [src/proxy.ts](src/proxy.ts) protects recruiter routes (`/dashboard(.*)` and `/interviews(.*)`) while keeping candidate call links (`/call/*`) and call session APIs public.
- **Server-Only Database Access:** All 6 tables in Supabase have Row Level Security (RLS) enabled. Frontend components never query Supabase directly with privileged credentials — they call `/api/db/*` routes backed by `SUPABASE_SERVICE_ROLE_KEY` in [src/lib/supabase-server.ts](src/lib/supabase-server.ts) and [src/lib/db/index.ts](src/lib/db/index.ts), which enforce Clerk authentication on private endpoints and strip private `voice_clone_embedding` vectors on public `GET /api/db/interviewers`.
- **Signed-Out Context Isolation:** Client context providers (`ClientProvider`, `InterviewProvider`) guard `useOrganization()` behind `useAuth().isSignedIn` so public candidate pages and auth routes never execute org hooks without a session.

### 2. Live Candidate Voice Interview Loop
1. **Session Registration (`POST /api/register-call`):** Creates a unique `gnani_*` call ID, resolves interviewer voice/language settings, and generates a localized opening greeting + first question (`evon-v3.5`).
2. **Audio Playback (`POST /api/gnani/tts`):** Synthesizes interviewer speech through Gnani `timbre-v3.0` or cloned speaker embeddings (`vachana-vc-v1`) and streams audio to the browser.
3. **Chunked Speech Capture (`src/lib/audio-recorder.ts`):** `WavMicRecorder` captures microphone audio and encodes 16kHz mono PCM WAV in `<= 25s` segments (`stopChunks(25)`) to stay within Gnani Prisma's 30-second REST duration limit.
4. **Transcription (`POST /api/gnani/stt`):** Sends each WAV chunk to Gnani `prisma-v3.0`, returning the merged transcript and detected language code (`detectedLanguageCode`).
5. **Adaptive Turn & Persistence (`POST /api/gnani/interview-turn`):** Prompts `evon-v3.5` (with `reasoning_effort: "none"` for strict JSON output) to decide follow-ups, next question, completion state (`shouldEnd`), and live sentiment, persisting transcripts to Supabase `response`.
6. **Post-Call Evaluation (`POST /api/get-call` & `POST /api/generate-insights`):** Computes structured scores (`overallScore`, `communication`, `softSkillSummary`, `questionSummaries`) and interview-wide key insights stored in Supabase.

### 3. Database Schema (`supabase/schema.sql`)
- **`organization` & `user`:** Clerk organization plans (`free`, `pro`, `free_trial_over`), quotas (`allowed_responses_count`), and recruiter profiles.
- **`interviewer`:** Voice personas (`name`, `empathy`, `exploration`, `rapport`, `speed`, `voice_id`, `language_code`, `voice_clone_embedding`).
- **`interview`:** Interview configuration, theme styling, `readable_slug`, generated `questions` JSONB, `insights`, and `normalize_interview_interviewer_id()` trigger.
- **`response` & `feedback`:** Call transcripts, `call_analysis`, `analytics` scores, tab-switch counts, candidate status, and post-call feedback ratings.

### 4. Repository Structure

```text
├── public/                 # Static images, favicons, /audio/*.wav, /interviewers/*.png
├── src/
│   ├── actions/            # Server action for PDF parsing (parse-pdf.ts)
│   ├── app/
│   │   ├── (client)/       # Clerk-protected recruiter UI (/dashboard, /interviews, /sign-in, /sign-up)
│   │   ├── (user)/         # Public candidate interview UI (/call/[interviewId])
│   │   └── api/            # Route handlers (db/*, gnani/*, register-call, get-call, create-*, generate-*)
│   ├── components/         # UI modules (call/, dashboard/, loaders/, ui/, navbar, sideMenu)
│   ├── contexts/           # React state providers (clients, interviewers, interviews, responses)
│   ├── lib/                # Gnani client & config, audio recorder, Supabase server client, DB repository, prompts
│   ├── services/           # Frontend API service wrappers & transcript analytics evaluator
│   └── types/              # TypeScript interfaces for DB tables, interviews, interviewers, and responses
├── supabase/
│   └── schema.sql          # Full PostgreSQL schema, FK indexes, trigger, and RLS setup
├── .env.example            # Required environment variable template
└── package.json            # App scripts, Next.js 16, Clerk Core 3, Supabase, Biome
```

---

## Initial Setup

1. Clone the repository and install packages:

```bash
git clone https://github.com/ManasSahu-001/VoxceGen.git
cd VoxceGen
yarn install
```

2. Copy the environment template into `.env` (keep values unquoted):

```bash
cp .env.example .env
```

---

## Service Configuration

### 1. Clerk Setup ([Clerk](https://clerk.com/))
1. Create an application in [Clerk Dashboard](https://dashboard.clerk.com/) and enable **Organizations** in **Organization Settings**.
2. Create an organization for your workspace.
3. Add the following to `.env`:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY` (server-only)
   - `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`
   - `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/dashboard`
   - `NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/dashboard`

### 2. Database Setup ([Supabase](https://supabase.com/))
1. Create a Supabase project.
2. Open the **SQL Editor**, paste [`supabase/schema.sql`](supabase/schema.sql), and run it to create all 6 tables, indexes, triggers, and RLS policies.
3. From **Project Settings → API**, add to `.env`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only secret — never expose with `NEXT_PUBLIC_`)

### 3. Gnani.ai Setup ([Gnani.ai](https://www.gnani.ai/))
All STT (`prisma-v3.0`), TTS (`timbre-v3.0`), Voice Cloning (`vachana-vc-v1`), and LLM (`evon-v3.5`) calls use your Gnani key:
- Add `GNANI_API_KEY` to `.env` (server-only).

---

## Running Locally

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Verify TypeScript, Biome formatting/linting, and production build before pushing:

```bash
npx tsc --noEmit
yarn check:ci
yarn build
```

---

## Deploying on Vercel

1. Import the GitHub repository into [Vercel](https://vercel.com/) (**Next.js** framework preset).
2. Add all environment variables from `.env.example`, setting `NEXT_PUBLIC_LIVE_URL` and `NEXT_PUBLIC_SITE_URL` to your Vercel production URL (e.g. `https://voxce-gen.vercel.app`).
3. Ensure `CLERK_SECRET_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `GNANI_API_KEY` match your target Clerk/Supabase/Gnani instances and are marked server-only (without `NEXT_PUBLIC_`).

---

## License

Licensed under the MIT License. See [LICENSE](LICENSE).
