import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileText,
  Globe2,
  Mic,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const FEATURES = [
  {
    icon: FileText,
    title: "Prompt & PDF Question Builder",
    description:
      "Upload candidate resumes or job briefs and generate structured technical and behavioral interview questions in seconds.",
  },
  {
    icon: Mic,
    title: "Live Multilingual Voice Room",
    description:
      "Natural spoken interviews powered by Gnani Prisma STT, Evon LLM, and Timbre TTS or custom cloned interviewer voices.",
  },
  {
    icon: BarChart3,
    title: "Instant Scoring & Insights",
    description:
      "Review communication scores, overall fit, candidate sentiment, and per-question Q&A summaries right after each call.",
  },
];

const PIPELINE_STEPS = [
  "Generate questions from role goals or uploaded PDFs",
  "Share a public candidate screening link across desktop or mobile",
  "Inspect automated transcripts, ratings, and status pipelines",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 via-white to-indigo-50/40">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-1.5 shrink-0">
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Voxce<span className="text-indigo-600">Gen</span>
            </span>
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full">
              Gnani.ai
            </span>
          </Link>

          <nav className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/sign-in"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors px-2 py-1.5"
            >
              Sign In
            </Link>
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-20 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                <Sparkles className="h-3.5 w-3.5" />
                Powered by Gnani.ai Prisma, Timbre &amp; Evon v3.5
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
                Autonomous Voice Screening{" "}
                <span className="text-indigo-600">for Modern Hiring Teams</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Create tailored voice interviews from job descriptions or resumes, screen candidates
                in English and Indian languages on any device, and turn every conversation into
                structured evaluation insights.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  href="/sign-in"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700 transition-all"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/explore"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#ec4899]/75 bg-[#060312] px-6 py-3.5 text-sm sm:text-base font-semibold tracking-wide text-[#f8fafc] shadow-[0_0_20px_rgba(236,72,153,0.28)] hover:border-[#00e5ff] hover:text-[#00e5ff] hover:shadow-[0_0_24px_rgba(0,229,255,0.35)] transition-all"
                >
                  <Sparkles className="h-4 w-4 text-[#fbbf24]" />
                  EXPLORE HOW IT WORKS
                </Link>
              </div>

              <div className="pt-2 space-y-2">
                {PIPELINE_STEPS.map((step) => (
                  <div key={step} className="flex items-center gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xl shadow-slate-200/60 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                      Voice Personas Ready
                    </p>
                    <h2 className="text-lg font-bold text-slate-900">Gnani Timbre &amp; Clones</h2>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                    <Globe2 className="h-3.5 w-3.5" />
                    11 Languages
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col items-center text-center">
                    <div className="h-20 w-20 rounded-full overflow-hidden border-2 border-indigo-200 bg-white mb-2">
                      <Image
                        src="/interviewers/Lisa.png"
                        alt="Explorer Lisa"
                        width={80}
                        height={80}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="text-sm font-semibold text-slate-900">Explorer Lisa</p>
                    <p className="text-xs text-slate-500">Timbre · Shivani</p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col items-center text-center">
                    <div className="h-20 w-20 rounded-full overflow-hidden border-2 border-indigo-200 bg-white mb-2">
                      <Image
                        src="/interviewers/Bob.png"
                        alt="Empathetic Bob"
                        width={80}
                        height={80}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="text-sm font-semibold text-slate-900">Empathetic Bob</p>
                    <p className="text-xs text-slate-500">Timbre · Devansh</p>
                  </div>
                </div>

                <div className="rounded-xl bg-indigo-50/70 border border-indigo-100 p-3.5 flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Recruiters authenticate via Clerk Organizations; candidate screening links stay
                    frictionless and work across desktop and mobile browsers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <p className="font-medium text-slate-700">
            Voxce<span className="text-indigo-600">Gen</span> Gnani.ai
          </p>
          <p>
            Voice AI powered by{" "}
            <a
              href="https://www.gnani.ai/"
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 hover:underline font-medium"
            >
              Gnani.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
