import { BarChart3, ChevronRight, FileText, Mic, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const CAPABILITIES = [
  {
    icon: FileText,
    title: "Brief & PDF Question Builder",
    description:
      "Turn job descriptions or uploaded candidate resumes into structured interview rounds with configurable follow-up depth.",
    badgeColor: "bg-[#635bff]/10 text-[#635bff]",
  },
  {
    icon: Mic,
    title: "Live Multilingual Voice Room",
    description:
      "Conduct browser voice interviews with Gnani Prisma STT, Evon LLM, and Timbre or cloned speaker voices across desktop and mobile.",
    badgeColor: "bg-[#90e0ff]/35 text-[#0a2540]",
  },
  {
    icon: BarChart3,
    title: "Automated Evaluation Signals",
    description:
      "Capture communication scores, overall suitability ratings, sentiment breakdown, and per-question answer summaries right after each call.",
    badgeColor: "bg-[#ffcb57]/35 text-[#0a2540]",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0a2540] vox-stripe-grid overflow-x-hidden">
      <div className="relative">
        {/* Vivid Diagonal Stripe-style Mesh Canvas */}
        <div
          aria-hidden="true"
          className="vox-stripe-mesh absolute inset-x-0 top-0 h-[470px] sm:h-[520px] lg:h-[540px] origin-top-left"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 54%, 0 86%)",
          }}
        />

        {/* Top Navigation seated directly on the vivid gradient */}
        <header className="relative z-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center gap-2 shrink-0">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  voxcegen
                </span>
                <span className="rounded-full bg-white/20 backdrop-blur px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  Gnani.ai
                </span>
              </Link>

              <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/90">
                <a href="#platform" className="hover:text-white transition-colors">
                  Platform
                </a>
                <Link href="/explore" className="hover:text-white transition-colors">
                  Walkthrough
                </Link>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Workspace
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
              <Link
                href="/explore"
                className="hidden sm:inline-flex items-center gap-0.5 text-sm font-semibold text-white/95 hover:text-white transition-colors"
              >
                Explore
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link
                href="/sign-in"
                className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-[#635bff] shadow-sm hover:bg-white/90 transition-colors"
              >
                Sign in
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Section overlapping the diagonal edge */}
        <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-16 sm:pt-12 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-6 pt-2 sm:pt-6">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.035em] text-[#0a2540] leading-[1.03]">
                Voice interview infrastructure for modern hiring
              </h1>

              <p className="text-base sm:text-lg text-[#425466] max-w-lg leading-relaxed pt-2">
                Create structured screenings from prompts or PDFs, run multilingual interviews with
                Gnani speech models, and review candidate scores inside one workspace.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/sign-in"
                  className="inline-flex items-center justify-center gap-1 rounded-full bg-[#0a2540] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#143354] transition-colors"
                >
                  Get Started
                  <ChevronRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/explore"
                  className="inline-flex items-center justify-center gap-1 rounded-full border border-[#0a2540]/15 bg-white/90 backdrop-blur px-5 py-2.5 text-sm font-semibold text-[#0a2540] hover:border-[#635bff] hover:text-[#635bff] transition-colors"
                >
                  EXPLORE HOW IT WORKS
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Layered Stripe-style Foreground Mobile Card + Background Workspace Window */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end pt-2 lg:pt-0">
              <div className="relative w-full max-w-[540px] lg:pl-16">
                {/* Back Layer: Workspace Overview Window */}
                <div className="hidden sm:block rounded-2xl border border-[#e3e8ee] bg-white/95 backdrop-blur shadow-2xl shadow-[#0a2540]/15 overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#e3e8ee] flex items-center justify-between gap-3 bg-[#f6f9fc]">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#0a2540]">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#635bff]" />
                      VOXCEGEN WORKSPACE
                    </div>
                    <div className="flex items-center gap-1.5 rounded-md border border-[#e3e8ee] bg-white px-2.5 py-1 text-[11px] text-[#64748b] w-44">
                      <Search className="h-3 w-3" />
                      Search interviews
                    </div>
                  </div>

                  <div className="p-5 pl-28 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#425466]">Evaluations</span>
                      <span className="rounded bg-[#ffcb57]/30 px-2 py-0.5 text-[11px] font-semibold text-[#0a2540]">
                        Gnani Evon v3.5
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-[#e3e8ee] p-3 bg-white">
                        <p className="text-[11px] text-[#64748b]">Avg Overall Score</p>
                        <p className="text-xl font-bold text-[#0a2540] mt-0.5">86 / 100</p>
                        <svg viewBox="0 0 120 32" className="w-full h-7 mt-2" aria-hidden="true">
                          <polyline
                            fill="none"
                            stroke="#635bff"
                            strokeWidth="2.2"
                            points="2,26 24,22 46,24 68,14 90,16 118,5"
                          />
                        </svg>
                      </div>
                      <div className="rounded-xl border border-[#e3e8ee] p-3 bg-white">
                        <p className="text-[11px] text-[#64748b]">Languages Ready</p>
                        <p className="text-xl font-bold text-[#0a2540] mt-0.5">10 + Auto</p>
                        <svg viewBox="0 0 120 32" className="w-full h-7 mt-2" aria-hidden="true">
                          <polyline
                            fill="none"
                            stroke="#a960ee"
                            strokeWidth="2.2"
                            points="2,24 28,20 54,15 80,18 102,9 118,7"
                          />
                        </svg>
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#e3e8ee] bg-[#f6f9fc] p-3 flex items-center justify-between text-xs">
                      <span className="font-medium text-[#0a2540]">Candidate Call Completion</span>
                      <span className="font-semibold text-[#635bff]">Active · Live STT/TTS</span>
                    </div>
                  </div>
                </div>

                {/* Foreground Layer: Floating Phone Call Card */}
                <div className="sm:absolute sm:left-0 sm:top-6 w-full max-w-[270px] mx-auto rounded-[28px] border-[5px] border-white bg-white shadow-2xl shadow-[#0a2540]/20 overflow-hidden">
                  <div className="h-24 vox-stripe-mesh p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-white/90">
                      <span>Voice Room</span>
                      <span className="rounded-full bg-white/25 px-2 py-0.5">Timbre v3.0</span>
                    </div>
                    <p className="text-sm font-bold text-white">Screening Call</p>
                  </div>

                  <div className="p-4 space-y-3 bg-white">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg border border-[#e3e8ee] bg-[#f6f9fc] p-2.5 text-center">
                        <div className="h-11 w-11 mx-auto rounded-full overflow-hidden border border-[#e3e8ee] bg-white mb-1.5">
                          <Image
                            src="/interviewers/Lisa.png"
                            alt="Explorer Lisa"
                            width={44}
                            height={44}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="text-[11px] font-semibold text-[#0a2540] truncate">
                          Explorer Lisa
                        </p>
                        <p className="text-[10px] text-[#64748b]">Shivani</p>
                      </div>
                      <div className="rounded-lg border border-[#e3e8ee] bg-[#f6f9fc] p-2.5 text-center">
                        <div className="h-11 w-11 mx-auto rounded-full overflow-hidden border border-[#e3e8ee] bg-white mb-1.5">
                          <Image
                            src="/interviewers/Bob.png"
                            alt="Empathetic Bob"
                            width={44}
                            height={44}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="text-[11px] font-semibold text-[#0a2540] truncate">
                          Empathetic Bob
                        </p>
                        <p className="text-[10px] text-[#64748b]">Devansh</p>
                      </div>
                    </div>

                    <div className="rounded-lg border border-[#e3e8ee] px-3 py-2 text-[11px] text-[#425466]">
                      Candidate Audio ·{" "}
                      <span className="font-semibold text-[#0a2540]">16kHz WAV</span>
                    </div>

                    <Link
                      href="/sign-in"
                      className="block w-full rounded-lg bg-[#0a2540] py-2 text-center text-xs font-semibold text-white hover:bg-[#143354] transition-colors"
                    >
                      Open Workspace
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <main id="platform" className="flex-1 bg-[#f6f9fc] border-t border-[#e3e8ee]">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-[#635bff] mb-2">
              Core Workflow
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a2540]">
              From job brief to scored candidate report
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAPABILITIES.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#e3e8ee] bg-white p-6 shadow-sm"
                >
                  <div
                    className={`h-10 w-10 rounded-lg ${item.badgeColor} flex items-center justify-center mb-4`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[#0a2540] mb-1.5">{item.title}</h3>
                  <p className="text-sm text-[#425466] leading-relaxed">{item.description}</p>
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
            Voice intelligence via{" "}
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
