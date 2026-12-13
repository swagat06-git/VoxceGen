import { ArrowRight, BarChart3, CheckCircle2, FileText, Mic } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const FEATURES = [
  {
    icon: FileText,
    title: "Structured Question Authoring",
    description:
      "Turn a role brief or uploaded resume PDF into calibrated technical and behavioral interview prompts.",
    accent: "bg-[#fef08a]/55 text-[#111827]",
  },
  {
    icon: Mic,
    title: "Browser Voice Screening",
    description:
      "Run low-friction spoken interviews in English and 10 Indian languages with Gnani Prisma, Evon, and Timbre.",
    accent: "bg-[#bae6fd]/60 text-[#111827]",
  },
  {
    icon: BarChart3,
    title: "Consistent Candidate Review",
    description:
      "Inspect full transcripts, communication ratings, sentiment breakdown, and per-question notes in one view.",
    accent: "bg-[#bbf7d0]/60 text-[#111827]",
  },
];

const WORKFLOW_NOTES = [
  {
    text: "Generate calibrated questions from job descriptions or PDF uploads",
    iconColor: "text-emerald-600",
  },
  {
    text: "Send one candidate screening link that works on desktop and mobile",
    iconColor: "text-amber-500",
  },
  {
    text: "Review communication scores, transcripts, and hiring statuses immediately",
    iconColor: "text-slate-800",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#111827]">
              VoxceGen
            </span>
            <span className="text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
              Gnani.ai
            </span>
          </Link>

          <nav className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/sign-in"
              className="text-sm font-medium text-slate-700 hover:text-[#111827] transition-colors px-2 py-1.5"
            >
              Sign In
            </Link>
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#facc15] px-4 py-2 text-sm font-semibold text-[#111827] shadow-sm hover:bg-[#eab308] transition-colors"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section
          className="border-b border-slate-200/80"
          style={{
            backgroundColor: "#e0f2fe",
            backgroundImage: [
              "radial-gradient(at 4% 10%, rgba(99, 102, 241, 0.72) 0px, transparent 48%)",
              "radial-gradient(at 44% 12%, rgba(217, 70, 239, 0.42) 0px, transparent 50%)",
              "radial-gradient(at 92% 16%, rgba(244, 63, 94, 0.68) 0px, transparent 52%)",
              "radial-gradient(at 80% 62%, rgba(244, 114, 182, 0.62) 0px, transparent 52%)",
              "radial-gradient(at 14% 72%, rgba(217, 249, 157, 0.78) 0px, transparent 50%)",
              "radial-gradient(at 36% 90%, rgba(134, 239, 172, 0.72) 0px, transparent 48%)",
              "radial-gradient(at 64% 92%, rgba(125, 211, 252, 0.85) 0px, transparent 52%)",
              "radial-gradient(at 94% 92%, rgba(147, 197, 253, 0.78) 0px, transparent 50%)",
            ].join(", "),
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-20 sm:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/45 backdrop-blur-sm px-3 py-1 text-xs font-medium text-[#111827] shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-slate-700" />
                  Voice Screening Platform · Gnani.ai
                </p>

                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111827] leading-[1.12]">
                  Screen candidates through{" "}
                  <span className="text-[#facc15] drop-shadow-[0_1px_1px_rgba(17,24,39,0.2)]">
                    natural voice interviews
                  </span>{" "}
                  at any scale
                  <span className="text-[#facc15]">.</span>
                </h1>

                <p className="text-base sm:text-lg text-[#1e293b] max-w-2xl leading-relaxed font-medium">
                  Publish structured interviews from a prompt or PDF, let candidates respond by
                  voice across English and regional languages, and review scored evaluations inside
                  your workspace.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <Link
                    href="/sign-in"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f172a] px-6 py-3 text-sm sm:text-base font-semibold text-[#facc15] shadow-md hover:bg-[#1e293b] transition-colors"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/explore"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/80 bg-white px-6 py-3 text-sm sm:text-base font-semibold text-[#111827] shadow-sm hover:bg-slate-50 transition-colors"
                  >
                    EXPLORE HOW IT WORKS
                  </Link>
                </div>

                <div className="pt-2 space-y-2.5">
                  {WORKFLOW_NOTES.map((note) => (
                    <div
                      key={note.text}
                      className="flex items-center gap-2.5 text-sm text-[#1e293b]"
                    >
                      <CheckCircle2 className={`h-4 w-4 ${note.iconColor} shrink-0`} />
                      <span>{note.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-white/70 bg-white shadow-xl shadow-slate-900/10 overflow-hidden">
                  <div
                    className="h-1.5 w-full"
                    style={{
                      background:
                        "linear-gradient(90deg, #6366f1 0%, #ec4899 35%, #facc15 68%, #38bdf8 100%)",
                    }}
                  />
                  <div className="p-5 sm:p-6 space-y-5">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Ready Voices
                        </p>
                        <h2 className="text-lg font-semibold text-[#111827]">
                          Gnani Timbre &amp; Clones
                        </h2>
                      </div>
                      <span className="rounded-md bg-[#fef3c7] px-2.5 py-1 text-xs font-semibold text-[#111827]">
                        10 Languages + Auto
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-lg border border-slate-200 bg-[#f8fafc] p-3.5 flex flex-col items-center text-center">
                        <div className="h-16 w-16 rounded-full overflow-hidden border border-slate-200 bg-white mb-2.5">
                          <Image
                            src="/interviewers/Lisa.png"
                            alt="Explorer Lisa"
                            width={64}
                            height={64}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="text-sm font-semibold text-[#111827]">Explorer Lisa</p>
                        <p className="text-xs text-slate-600">Voice · Shivani</p>
                      </div>

                      <div className="rounded-lg border border-slate-200 bg-[#f8fafc] p-3.5 flex flex-col items-center text-center">
                        <div className="h-16 w-16 rounded-full overflow-hidden border border-slate-200 bg-white mb-2.5">
                          <Image
                            src="/interviewers/Bob.png"
                            alt="Empathetic Bob"
                            width={64}
                            height={64}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="text-sm font-semibold text-[#111827]">Empathetic Bob</p>
                        <p className="text-xs text-slate-600">Voice · Devansh</p>
                      </div>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-[#f8fafc] px-3.5 py-3 text-xs text-slate-600 leading-relaxed">
                      Recruiters sign in via Clerk Organizations while candidate screening links
                      open directly without account creation.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f8fafc] border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div
                      className={`h-10 w-10 rounded-lg ${feature.accent} flex items-center justify-center mb-4`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-[#111827] mb-1.5">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-600">
          <p className="font-semibold text-[#111827]">VoxceGen Gnani.ai</p>
          <p>
            Built with{" "}
            <a
              href="https://www.gnani.ai/"
              target="_blank"
              rel="noreferrer"
              className="text-[#111827] underline decoration-[#facc15] decoration-2 underline-offset-4 font-semibold"
            >
              Gnani.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
