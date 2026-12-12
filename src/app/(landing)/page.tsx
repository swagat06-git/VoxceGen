import { ArrowRight, BarChart3, CheckCircle2, FileText, Mic } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const FEATURES = [
  {
    icon: FileText,
    title: "Structured Question Authoring",
    description:
      "Turn a role brief or uploaded resume PDF into calibrated technical and behavioral interview prompts.",
    accent: "bg-[#635bff]/10 text-[#635bff]",
  },
  {
    icon: Mic,
    title: "Browser Voice Screening",
    description:
      "Run low-friction spoken interviews in English and 10 Indian languages with Gnani Prisma, Evon, and Timbre.",
    accent: "bg-[#90e0ff]/35 text-[#0a2540]",
  },
  {
    icon: BarChart3,
    title: "Consistent Candidate Review",
    description:
      "Inspect full transcripts, communication ratings, sentiment breakdown, and per-question notes in one view.",
    accent: "bg-[#ffcb57]/30 text-[#0a2540]",
  },
];

const WORKFLOW_NOTES = [
  "Generate calibrated questions from job descriptions or PDF uploads",
  "Send one candidate screening link that works on desktop and mobile",
  "Review communication scores, transcripts, and hiring statuses immediately",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f9fc] text-[#0a2540]">
      <header className="sticky top-0 z-20 border-b border-[#e3e8ee] bg-white/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#0a2540]">
              Voxce<span className="text-[#635bff]">Gen</span>
            </span>
            <span className="text-xs font-semibold text-[#635bff] bg-[#635bff]/10 px-2.5 py-0.5 rounded-full">
              Gnani.ai
            </span>
          </Link>

          <nav className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/sign-in"
              className="text-sm font-medium text-[#425466] hover:text-[#0a2540] transition-colors px-2 py-1.5"
            >
              Sign In
            </Link>
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#635bff] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#4f46e5] transition-colors"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="vox-mesh-hero border-b border-[#e3e8ee]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-20 sm:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#e3e8ee] bg-white px-3 py-1 text-xs font-medium text-[#425466] shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-[#635bff]" />
                  Voice Screening Platform · Gnani.ai
                </p>

                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0a2540] leading-[1.12]">
                  Screen candidates through natural voice interviews{" "}
                  <span className="text-[#635bff]">at any scale.</span>
                </h1>

                <p className="text-base sm:text-lg text-[#425466] max-w-2xl leading-relaxed">
                  Publish structured interviews from a prompt or PDF, let candidates respond by
                  voice across English and regional languages, and review scored evaluations inside
                  your workspace.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <Link
                    href="/sign-in"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#635bff] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-[#4f46e5] transition-colors"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/explore"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#e3e8ee] bg-white px-6 py-3 text-sm sm:text-base font-semibold text-[#0a2540] shadow-sm hover:border-[#635bff] hover:text-[#635bff] transition-colors"
                  >
                    EXPLORE HOW IT WORKS
                  </Link>
                </div>

                <div className="pt-2 space-y-2.5">
                  {WORKFLOW_NOTES.map((note) => (
                    <div key={note} className="flex items-center gap-2.5 text-sm text-[#425466]">
                      <CheckCircle2 className="h-4 w-4 text-[#635bff] shrink-0" />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-[#e3e8ee] bg-white shadow-lg shadow-[#0a2540]/5 overflow-hidden">
                  <div className="h-1.5 w-full vox-mesh-bar" />
                  <div className="p-5 sm:p-6 space-y-5">
                    <div className="flex items-center justify-between border-b border-[#e3e8ee] pb-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#635bff]">
                          Ready Voices
                        </p>
                        <h2 className="text-lg font-semibold text-[#0a2540]">
                          Gnani Timbre &amp; Clones
                        </h2>
                      </div>
                      <span className="rounded-md bg-[#ffcb57]/25 px-2.5 py-1 text-xs font-semibold text-[#0a2540]">
                        10 Languages + Auto
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-lg border border-[#e3e8ee] bg-[#f6f9fc] p-3.5 flex flex-col items-center text-center">
                        <div className="h-16 w-16 rounded-full overflow-hidden border border-[#e3e8ee] bg-white mb-2.5">
                          <Image
                            src="/interviewers/Lisa.png"
                            alt="Explorer Lisa"
                            width={64}
                            height={64}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="text-sm font-semibold text-[#0a2540]">Explorer Lisa</p>
                        <p className="text-xs text-[#425466]">Voice · Shivani</p>
                      </div>

                      <div className="rounded-lg border border-[#e3e8ee] bg-[#f6f9fc] p-3.5 flex flex-col items-center text-center">
                        <div className="h-16 w-16 rounded-full overflow-hidden border border-[#e3e8ee] bg-white mb-2.5">
                          <Image
                            src="/interviewers/Bob.png"
                            alt="Empathetic Bob"
                            width={64}
                            height={64}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="text-sm font-semibold text-[#0a2540]">Empathetic Bob</p>
                        <p className="text-xs text-[#425466]">Voice · Devansh</p>
                      </div>
                    </div>

                    <div className="rounded-lg border border-[#e3e8ee] bg-[#f6f9fc] px-3.5 py-3 text-xs text-[#425466] leading-relaxed">
                      Recruiters sign in via Clerk Organizations while candidate screening links
                      open directly without account creation.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-xl border border-[#e3e8ee] bg-white p-6 shadow-sm"
                >
                  <div
                    className={`h-10 w-10 rounded-lg ${feature.accent} flex items-center justify-center mb-4`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[#0a2540] mb-1.5">{feature.title}</h3>
                  <p className="text-sm text-[#425466] leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e3e8ee] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#425466]">
          <p className="font-semibold text-[#0a2540]">
            Voxce<span className="text-[#635bff]">Gen</span> Gnani.ai
          </p>
          <p>
            Built with{" "}
            <a
              href="https://www.gnani.ai/"
              target="_blank"
              rel="noreferrer"
              className="text-[#635bff] hover:underline font-medium"
            >
              Gnani.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
