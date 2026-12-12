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

## Getting Started locally

First install the packages:

```bash
yarn
```

Run the development server:

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Self Hosting

We recommend using [Vercel](https://vercel.com/) to host the app.

## Contributing

If you'd like to contribute to FoloUp, feel free to fork the repository, make your changes, and submit a pull request. Contributions are welcomed and appreciated.

For a detailed guide on contributing, read the [CONTRIBUTING.md](CONTRIBUTING.md) file.

## Show Your Support 🌟

If you find FoloUp helpful, please consider giving us a star on GitHub! It helps us reach more developers and continue improving the project.

## Products built on top of FoloUp 🚀

<div style="display: flex; flex-direction: row; gap: 40px; align-items: center;">
  <a href="https://talvin.ai/" target="_blank" style="text-align: center; text-decoration: none;">
    <img src="https://pbs.twimg.com/profile_images/1910041959508422656/OEnXp-kO_400x400.jpg" alt="Talvin AI Logo" height="100" style="border-radius: 20%;">
    <p>Talvin AI</p>
  </a>
  <a href="https://tryrapidscreen.com/" target="_blank" style="text-align: center; text-decoration: none;">
    <img src="https://media.licdn.com/dms/image/v2/D4E0BAQGbqXmQPuIQ2Q/company-logo_200_200/B4EZaWsDTcHcAM-/0/1746284852800/tryhiregenius_logo?e=1764201600&v=beta&t=WCrVzO0pczI72ZRR-1mbblF7NdMhS-5XdeiAO6Q5-7w" alt="Rapidscreen Logo" height="100" style="border-radius: 20%;">
    <p>Rapidscreen</p>
  </a>
  <a href="https://techifysolutions.com/blog/interview-screening-with-ai/" target="_blank" style="text-align: center; text-decoration: none;">
  <img src="https://media.licdn.com/dms/image/v2/C4E0BAQFMfuKEtkDeGA/company-logo_200_200/company-logo_200_200/0/1633590742751/techify_solutions_pvt_ltd_logo?e=1764201600&v=beta&t=A6S_wFET56L1j037GOnEUaitHZQD032ybOY0-Cm4l5Q" alt="Techify Logo" height="100" style="border-radius: 20%;">
  <p>Techify Solutions</p>
  </a>
</div>

## Contact

If you have any questions or feedback, please feel free to reach out to us at [suveen.te1[at]gmail.com](mailto:suveen.te1@gmail.com).

## License

The software code is licensed under the MIT License.
