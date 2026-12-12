```text
██╗   ██╗  ██████╗  ██╗  ██╗  ██████╗ ███████╗  ██████╗  ███████╗ ███╗   ██╗
██║   ██║ ██╔═══██╗ ╚██╗██╔╝ ██╔════╝ ██╔════╝ ██╔════╝  ██╔════╝ ████╗  ██║
██║   ██║ ██║   ██║  ╚███╔╝  ██║      █████╗   ██║  ███╗ █████╗   ██╔██╗ ██║
╚██╗ ██╔╝ ██║   ██║  ██╔██╗  ██║      ██╔══╝   ██║   ██║ ██╔══╝   ██║╚██╗██║
 ╚████╔╝  ╚██████╔╝ ██╔╝ ██╗ ╚██████╗ ███████╗ ╚██████╔╝ ███████╗ ██║ ╚████║
  ╚═══╝    ╚═════╝  ╚═╝  ╚═╝  ╚═════╝ ╚══════╝  ╚═════╝  ╚══════╝ ╚═╝  ╚═══╝

            [ AUTONOMOUS VOICE SCREENING & INTERVIEW PLATFORM ]
           [ GNANI.AI + NEXT.JS 16 + SUPABASE + CLERK + VERCEL ]
```

# VoxceGen Gnani.ai — Autonomous Voice Screening & Candidate Evaluation Platform

**Live Application:** [https://voxce-gen.vercel.app/](https://voxce-gen.vercel.app/)

VoxceGen is an end-to-end voice screening and candidate intelligence platform built with **Next.js 16**, **Clerk Core 3**, **Supabase PostgreSQL**, and the **Gnani.ai Vachana** speech and language stack (`prisma-v3.0` STT, `timbre-v3.0` TTS, `vachana-vc-v1` Voice Cloning, and `evon-v3.5` LLM).

Recruiters can create tailored interviews from prompts or uploaded PDF documents, customize AI interviewer personalities and voices (including cloned custom voices), share public candidate screening links, and inspect automated candidate transcripts, communication scores, sentiment, and organization-wide analytics — across both desktop and mobile browsers.

---

## Live Deployment & Access

- **Production URL:** [https://voxce-gen.vercel.app/](https://voxce-gen.vercel.app/)
- **Recruiter Dashboard (Clerk Auth Protected):** [`https://voxce-gen.vercel.app/dashboard`](https://voxce-gen.vercel.app/dashboard)
- **Interviewer Studio (Clerk Auth Protected):** [`https://voxce-gen.vercel.app/dashboard/interviewers`](https://voxce-gen.vercel.app/dashboard/interviewers)
- **Candidate Interview Room (Public Link):** `https://voxce-gen.vercel.app/call/<interviewId-or-slug>`

---

## Key Capabilities

- **Prompt & Document-Driven Question Generation:** Upload candidate resumes, role briefs, or question banks as PDFs (parsed server-side via `pdfjs-dist` in [`src/actions/parse-pdf.ts`](src/actions/parse-pdf.ts)) or enter job objectives to generate structured interview questions via Gnani `evon-v3.5`.
- **Multilingual Conversational Voice Screening:** Supports `indic-auto` language auto-detection alongside `en-IN` and 9 Indian languages (`hi-IN`, `bn-IN`, `ta-IN`, `te-IN`, `kn-IN`, `ml-IN`, `mr-IN`, `gu-IN`, `pa-IN`) defined in [`src/lib/gnani-config.ts`](src/lib/gnani-config.ts).
- **10 Gnani Timbre Preset Voices + Voice Cloning:** Ships with default interviewers (`Explorer Lisa` using `Shivani`, `Empathetic Bob` using `Devansh`), 10 selectable Timbre voices, and speaker-embedding voice cloning via microphone recording or audio upload (`vachana-vc-v1`).
- **Adaptive Real-Time Turn Engine:** Follows ordered interview questions with configurable follow-up depth (`Low`, `Medium`, `High`), adapts dynamically to candidate answers, detects interview completion (`shouldEnd`), and persists transcripts after every turn.
- **Automated Post-Call Evaluation & Analytics:** Computes `overallScore`, `communication` score and feedback, `softSkillSummary`, sentiment classification (`Positive` / `Neutral` / `Negative`), and per-question answer summaries automatically upon call end.
- **Integrity & Responsive UX:** Tracks tab-switching (`tab_switch_count`), guards duplicate emails when non-anonymous, supports custom brand colors/logos per interview, and adapts cleanly to mobile phone screens.

---

## Tech Stack

| Layer | Technology | Implementation |
| --- | --- | --- |
| **Framework** | Next.js `16.4.5` (App Router) + React 18 + TypeScript | `src/app/` |
| **Authentication & Orgs** | Clerk Core 3 (`@clerk/nextjs@^7.15.0`) | [`src/proxy.ts`](src/proxy.ts), [`(client)/layout.tsx`](src/app/(client)/layout.tsx) |
| **Database** | Supabase PostgreSQL (RLS enabled on all 6 tables) | [`supabase/schema.sql`](supabase/schema.sql), [`src/lib/db/index.ts`](src/lib/db/index.ts) |
| **LLM Reasoning & Scoring** | Gnani `evon-v3.5` (`/v1/chat/completions`) | [`src/lib/gnani.ts`](src/lib/gnani.ts) |
| **Speech-to-Text (STT)** | Gnani `prisma-v3.0` (`/stt/v3`) | [`src/app/api/gnani/stt/route.ts`](src/app/api/gnani/stt/route.ts) |
| **Text-to-Speech (TTS)** | Gnani `timbre-v3.0` & `vachana-vc-v1` (`/api/v1/tts/inference`) | [`src/app/api/gnani/tts/route.ts`](src/app/api/gnani/tts/route.ts) |
| **Voice Cloning** | Gnani `vachana-vc-v1` (`/api/v1/tts/voice-clone/embeddings`) | [`src/app/api/gnani/voice-clone/route.ts`](src/app/api/gnani/voice-clone/route.ts) |
| **Client Audio Capture** | Custom 16kHz Mono PCM WAV recorder (25s chunking) | [`src/lib/audio-recorder.ts`](src/lib/audio-recorder.ts) |
| **PDF Extraction** | `pdfjs-dist` Server Action (node worker traced) | [`src/actions/parse-pdf.ts`](src/actions/parse-pdf.ts), [`next.config.js`](next.config.js) |
| **UI & Styling** | Tailwind CSS, Radix UI, NextUI, MUI X Charts, TanStack Table | `src/components/` |
| **Code Quality & Hosting** | Biome (`@biomejs/biome`) + Vercel (Fluid Compute) | [`biome.json`](biome.json), [`https://voxce-gen.vercel.app/`](https://voxce-gen.vercel.app/) |

---

## System Architecture

### 1. High-Level Component & Data Architecture

```mermaid
flowchart LR
  subgraph Client["Browser (Desktop & Mobile)"]
    Recruiter["Recruiter UI\n/dashboard, /interviews/*"]
    Candidate["Candidate UI\n/call/[interviewId]"]
    Mic["WavMicRecorder\n16kHz Mono PCM WAV (<=25s chunks)"]
  end

  subgraph NextServer["Next.js 16 App Router (Vercel)"]
    Proxy["Clerk Edge Proxy\nsrc/proxy.ts"]
    Actions["PDF Parser Server Action\nsrc/actions/parse-pdf.ts"]
    DbApi["DB Proxy APIs\n/api/db/*"]
    VoiceApi["Gnani Speech & Turn APIs\n/api/gnani/*"]
    Orchestration["Session & Evaluation APIs\n/api/{register-call, get-call, create-*, generate-*}"]
  end

  subgraph External["Managed Cloud Services"]
    Clerk["Clerk Core 3\nAuth & Organizations"]
    Gnani["Gnani Vachana API\napi.vachana.ai"]
    Supabase["Supabase PostgreSQL\nRLS Enabled"]
  end

  Recruiter -->|Session Cookies| Proxy --> DbApi
  Recruiter -->|PDF Upload| Actions
  Candidate -->|Public Link| VoiceApi
  Candidate -->|Live Speech| Mic --> VoiceApi
  VoiceApi -->|Prisma STT / Evon LLM / Timbre TTS / VC| Gnani
  Orchestration -->|Questions / Analytics / Insights| Gnani
  DbApi & Orchestration -->|SUPABASE_SERVICE_ROLE_KEY| Supabase
  Proxy -->|Token Verification| Clerk
```

### 2. Live Candidate Voice Interview Sequence

```mermaid
sequenceDiagram
  actor Candidate
  participant CallUI as Call UI (/call/[interviewId])
  participant Reg as POST /api/register-call
  participant TTS as POST /api/gnani/tts
  participant STT as POST /api/gnani/stt
  participant Turn as POST /api/gnani/interview-turn
  participant Eval as POST /api/get-call
  participant Gnani as Gnani.ai Vachana APIs
  participant DB as Supabase PostgreSQL

  Candidate->>CallUI: Enter name & email, click Start Interview
  CallUI->>Reg: interviewer_id, interview_id, dynamic_data
  Reg->>DB: Fetch interviewer & interview config
  Reg->>Gnani: Localize greeting (evon-v3.5 if non-en-IN)
  Reg-->>CallUI: call_id (gnani_*), greeting, voice_id, language_code
  CallUI->>DB: POST /api/db/responses (create call row)
  CallUI->>TTS: Synthesize greeting
  TTS->>Gnani: timbre-v3.0 (24kHz MP3) or vachana-vc-v1 (44.1kHz WAV)
  TTS-->>CallUI: Audio stream played to candidate

  loop Until candidate finishes or shouldEnd = true
    CallUI->>CallUI: WavMicRecorder captures 16kHz PCM WAV (<=25s chunks)
    Candidate->>CallUI: Click Send Answer
    CallUI->>STT: Audio chunk(s)
    STT->>Gnani: prisma-v3.0 (/stt/v3)
    STT-->>CallUI: Merged transcript + detectedLanguageCode
    CallUI->>Turn: history, userMessage, detectedLanguageCode
    Turn->>Gnani: evon-v3.5 (JSON reply, shouldEnd, userSentiment, callSummary)
    Turn->>DB: Persist updated transcript & live analysis
    Turn-->>CallUI: Next spoken reply + shouldEnd flag
    CallUI->>TTS: Synthesize interviewer reply
  end

  CallUI->>Eval: Finalize call & score transcript
  Eval->>Gnani: evon-v3.5 structured scoring rubric
  Eval->>DB: Save analytics & mark is_analysed = true
```

### 3. Gnani.ai Integration Pipeline (`src/lib/gnani.ts`)

All external AI calls go strictly through server-side routes using `GNANI_API_KEY` (`X-API-Key-ID` / `Bearer` headers), never exposed to the browser:

- **LLM (`evon-v3.5` on `/v1/chat/completions`):** Configured with `reasoning_effort: "none"` so completion tokens produce immediate direct text/JSON rather than hidden reasoning tokens, wrapped in a 3-attempt exponential backoff (`1s`, `2s`, `3s`) on HTTP `429` rate limits and safe JSON extraction (`extractJsonFromLlmText`).
- **Speech-to-Text (`prisma-v3.0` on `/stt/v3`):** Accepts multi-chunk WAV uploads from `WavMicRecorder` (`stopChunks(25)` splits answers into `<= 25s` 16kHz mono PCM WAV segments so long answers never exceed Gnani Prisma's 30-second REST duration cap).
- **Text-to-Speech (`/api/v1/tts/inference`):**
  - **Preset Voices (`timbre-v3.0`):** Synthesizes 24kHz MP3 (`128k` bitrate) using voices such as `Shivani`, `Devansh`, `Anitasingh`, `Rakesh`, `Sneha`, `Arko`, `Priyasharm`, `Rahulmehta`, `Swathi`, and `Vikramdasu`.
  - **Cloned Voices (`vachana-vc-v1`):** Generates 44.1kHz `linear_pcm` WAV audio from stored `speaker_embedding` JSON payloads.
- **Voice Cloning (`/api/v1/tts/voice-clone/embeddings`):** Clerk-authenticated recruiters upload or record a reference sample to extract a reusable `voice_clone_embedding` JSON object stored in `public.interviewer`.

### 4. Security, Auth & Database Boundaries

- **Route Protection (`src/proxy.ts`):** Uses Clerk Core 3 `clerkMiddleware` + `createRouteMatcher` to enforce authentication on `/dashboard(.*)` and `/interviews(.*)` while keeping `/call(.*)` and candidate API routes publicly accessible.
- **Client Auth Isolation:** `ClientProvider` ([`src/contexts/clients.context.tsx`](src/contexts/clients.context.tsx)) and `InterviewProvider` ([`src/contexts/interviews.context.tsx`](src/contexts/interviews.context.tsx)) isolate `useOrganization()` inside `useAuth().isSignedIn`-gated child components so signed-out visitors on `/sign-in`, `/sign-up`, and `/call/*` never execute session-bound Clerk hooks.
- **Database Proxy & RLS (`src/lib/db/index.ts`):** All 6 Postgres tables enable Row Level Security (`ENABLE ROW LEVEL SECURITY`) with zero direct client table exposure. Frontend services (`src/services/*.service.ts`) call `/api/db/*` endpoints, which authenticate recruiter operations via Clerk `auth()` and query Supabase via `SUPABASE_SERVICE_ROLE_KEY`. Public `GET /api/db/interviewers` explicitly strips `voice_clone_embedding` vectors before returning data.

---

## API Routes Reference

| Endpoint | Method(s) | Auth | Purpose |
| --- | --- | --- | --- |
| `/api/db/clients` | `GET`, `POST`, `PATCH` | Clerk `auth()` | Sync Clerk users/organizations and track quota plans |
| `/api/db/interviewers` | `GET`, `POST` | Public `GET` (no embeddings) / Clerk `POST` | List interviewers or create custom/cloned interviewers |
| `/api/db/interviews` | `GET`, `POST`, `PATCH`, `DELETE` | Public `GET ?id=` / Clerk `auth()` | Interview CRUD, respondent lookup, and org deactivation |
| `/api/db/responses` | `GET`, `POST`, `PATCH`, `DELETE` | Public duplicate email & call saves / Clerk `auth()` | Persist candidate sessions, transcripts, statuses, counts |
| `/api/db/feedback` | `POST` | Public (validated `interview_id`) | Store candidate satisfaction ratings and feedback |
| `/api/create-interview` | `POST` | Clerk `auth()` | Generate share URL, `readable_slug`, and persist interview |
| `/api/create-interviewer` | `GET` | Clerk `auth()` | Seed preset `Explorer Lisa` and `Empathetic Bob` records |
| `/api/generate-interview-questions` | `POST` | Server route | Generate structured questions + interview summary via `evon-v3.5` |
| `/api/generate-insights` | `POST` | Server route | Summarize aggregate candidate insights across responses |
| `/api/register-call` | `POST` | Public | Start `gnani_*` call session and localize greeting via `evon-v3.5` |
| `/api/get-call` | `POST` | Public | Score call transcript via `evon-v3.5` and save analytics |
| `/api/gnani/stt` | `POST` | Public | Transcribe candidate WAV audio via Gnani `prisma-v3.0` |
| `/api/gnani/tts` | `POST` | Public | Synthesize interviewer speech via `timbre-v3.0` / `vachana-vc-v1` |
| `/api/gnani/interview-turn` | `POST` | Public | Compute next adaptive reply, completion state, and live summary |
| `/api/gnani/voice-clone` | `POST` | Clerk `auth()` | Extract speaker embedding via Gnani `vachana-vc-v1` |

---

## Database Schema (`supabase/schema.sql`)

| Table | Key Columns | Integrity & Performance |
| --- | --- | --- |
| `public.organization` | `id`, `name`, `image_url`, `allowed_responses_count`, `plan` (`free` \| `pro` \| `free_trial_over`) | RLS enabled; plan defaults to `free` with 10-response quota |
| `public."user"` | `id`, `email`, `organization_id` | FK to `organization(id)`, indexed on `organization_id` |
| `public.interviewer` | `id`, `name`, `voice_id`, `language_code`, `voice_clone_embedding`, `empathy`, `exploration`, `rapport`, `speed` | Stores Timbre voices & JSONB clone embeddings; RLS enabled |
| `public.interview` | `id`, `readable_slug`, `interviewer_id`, `questions`, `insights`, `language_code`, `is_active`, `is_anonymous`, `theme_color` | Indexed on `organization_id`, `user_id`, `interviewer_id`; `trg_normalize_interview_interviewer_id` normalizes `0` → `NULL` |
| `public.response` | `id`, `interview_id`, `call_id` (unique), `details`, `analytics`, `is_analysed`, `is_ended`, `candidate_status`, `duration`, `tab_switch_count` | Cascades on `interview` deletion; indexed on `interview_id` |
| `public.feedback` | `id`, `interview_id`, `email`, `feedback`, `satisfaction` | Cascades on `interview` deletion; indexed on `interview_id` |

---

## Repository Structure

```text
├── public/                     # Static icons, illustrations, /audio/*.wav, /interviewers/*.png
├── src/
│   ├── actions/                # Next.js Server Action for PDF extraction (parse-pdf.ts)
│   ├── app/
│   │   ├── (client)/           # Clerk-protected recruiter UI (/dashboard, /interviews/[id], /sign-in, /sign-up)
│   │   ├── (user)/             # Public candidate screening room (/call/[interviewId])
│   │   ├── api/                # REST endpoints (db/*, gnani/*, register-call, get-call, create-*, generate-*)
│   │   └── globals.css         # Tailwind base styles and design tokens
│   ├── components/
│   │   ├── call/               # Live voice room, analytics display (callInfo), feedback form, tab-switch warning
│   │   ├── dashboard/          # Modals, interview creation popups, edit view, tables, charts, interviewer studio
│   │   ├── loaders/            # Branded logo and progress spinners
│   │   ├── ui/                 # Radix/Shadcn UI primitives
│   │   ├── navbar.tsx          # Header with brand switcher, OrganizationSwitcher, UserButton
│   │   ├── providers.tsx       # Theme, React Query, and signed-in-guarded Clerk context composition
│   │   └── sideMenu.tsx        # Desktop left sidebar + mobile bottom navigation bar
│   ├── contexts/               # ClientProvider, InterviewerProvider, InterviewProvider, ResponseProvider
│   ├── lib/                    # Gnani client & config, WavMicRecorder, Supabase clients, DB repo, prompt builders
│   ├── services/               # Client API wrappers & Gnani transcript evaluation logic
│   ├── types/                  # Database, Interview, Interviewer, Organization, Response, and User types
│   └── proxy.ts                # Clerk edge middleware protecting recruiter dashboard routes
├── supabase/
│   └── schema.sql              # Complete PostgreSQL schema, trigger, FK indexes, and RLS setup
├── .env.example                # Environment variable template
├── biome.json                  # Biome formatter & linter rules
├── next.config.js              # Webpack/Next.js config (pdfjs-dist tracing, / -> /dashboard redirect)
├── package.json                # Scripts and locked dependencies
├── postcss.config.js           # PostCSS plugin config
├── tailwind.config.ts          # Tailwind CSS theme configuration
└── tsconfig.json               # TypeScript configuration and @/* path alias
```

---

## Local Development Setup

### 1. Clone & Install

```bash
git clone https://github.com/ManasSahu-001/VoxceGen.git
cd VoxceGen
yarn install
cp .env.example .env
```

### 2. Configure Environment Variables (`.env`)

Populate `.env` with unquoted values:

| Variable | Visibility | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Public | Clerk frontend application key |
| `CLERK_SECRET_KEY` | **Server-only** | Clerk backend verification key |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | Public | Clerk sign-up path (`/sign-up`) |
| `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL` | Public | Core 3 post-sign-in redirect (`/dashboard`) |
| `NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL` | Public | Core 3 post-sign-up redirect (`/dashboard`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project URL (`https://<ref>.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public | Supabase project publishable/anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-only** | Privileged key used strictly in server API routes (`src/lib/supabase-server.ts`) |
| `GNANI_API_KEY` | **Server-only** | Gnani Vachana API key powering STT, TTS, Voice Cloning, and Evon LLM |
| `NEXT_PUBLIC_LIVE_URL` | Public | Hostname used when generating interview share URLs (`localhost:3000` locally, `voxce-gen.vercel.app` in prod) |
| `NEXT_PUBLIC_SITE_URL` | Public | Base metadata URL (`http://localhost:3000` locally, `https://voxce-gen.vercel.app` in prod) |

### 3. Provision Clerk & Supabase

1. **Clerk ([Clerk Dashboard](https://dashboard.clerk.com/)):**
   - Enable **Organizations** under **Organization Settings** and create at least one organization.
   - Ensure your app uses `@clerk/nextjs@^7.15.0` (Core 3) so Clerk FAPI accepts browser sign-ins.
2. **Supabase ([Supabase Dashboard](https://supabase.com/dashboard)):**
   - Open **SQL Editor**, paste [`supabase/schema.sql`](supabase/schema.sql), and execute it to provision all 6 tables, indexes, trigger, and RLS policies.

### 4. Start & Verify Locally

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

Run static checks and production build verification before pushing:

```bash
npx tsc --noEmit
yarn check:ci
yarn build
```

---

## Production Deployment (Vercel)

Live deployment: [https://voxce-gen.vercel.app/](https://voxce-gen.vercel.app/)

1. Connect `ManasSahu-001/VoxceGen` to **Vercel** with the **Next.js** framework preset.
2. Add every variable from `.env.example` in **Project Settings → Environment Variables**:
   - Set `NEXT_PUBLIC_LIVE_URL=voxce-gen.vercel.app` and `NEXT_PUBLIC_SITE_URL=https://voxce-gen.vercel.app`
   - Keep `CLERK_SECRET_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `GNANI_API_KEY` **without** `NEXT_PUBLIC_` prefixes.
3. Enable **Fluid Compute** in Vercel project settings for responsive server/AI routes (`generate-interview-questions`, `gnani/*`, `get-call`).
4. Push to `main` — Vercel automatically installs via `yarn.lock`, runs `yarn run build` (`next build --webpack`), and deploys to [https://voxce-gen.vercel.app/](https://voxce-gen.vercel.app/).

---

## License

Licensed under the MIT License. See [LICENSE](LICENSE).
