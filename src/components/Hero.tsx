import { DOI_URL, ORCID_URL, TENETS } from "@/data/content";
import { ArrowDown, ArrowRight, ArrowUpRight, DoubleArrow } from "./Icons";
import { DoiLink } from "./ui";

const MINI_TONES = {
  bio: "border-bio/20 bg-paper text-ink",
  coupling: "border-forest bg-forest text-paper",
  silicon: "border-silicon/20 bg-paper text-ink",
} as const;

function MiniNode({ tone, title, sub }: { tone: keyof typeof MINI_TONES; title: string; sub: string }) {
  return (
    <div className={`min-w-0 flex-1 rounded-xl border px-1 py-2 text-center ${MINI_TONES[tone]}`}>
      <span className="block font-serif text-[0.92rem] leading-tight tracking-[-0.01em]">{title}</span>
      <span className="mt-1 block font-mono text-[7.5px] uppercase tracking-[0.12em] opacity-55">{sub}</span>
    </div>
  );
}

function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-glow-a" />
      <div className="hero-glow-b" />
      <div className="hero-grid" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* organic dendritic tracery, left */}
        <g stroke="#D9A47F" strokeOpacity="0.22" strokeWidth="1">
          <path d="M-40 660 C 90 610 150 700 270 660 S 430 560 540 610" />
          <path d="M270 660 C 300 720 260 770 300 840" />
          <path d="M-30 300 C 100 250 170 320 300 280 S 420 210 520 250" />
          <path d="M300 280 C 320 230 380 210 400 160" />
          <path d="M-20 500 C 80 460 140 520 220 490" />
          <path d="M120 620 C 100 690 130 730 110 810" />
        </g>
        <g fill="#D9A47F" fillOpacity="0.45">
          <circle cx="540" cy="610" r="3" />
          <circle cx="520" cy="250" r="2.6" />
          <circle cx="400" cy="160" r="2.2" />
          <circle cx="220" cy="490" r="2.4" />
        </g>
        {/* circuit tracery, right */}
        <g stroke="#6FBDB3" strokeOpacity="0.22" strokeWidth="1">
          <path d="M1500 120 H 1330 V 210 H 1220 V 270 H 1120" />
          <path d="M1380 700 H 1270 V 620 H 1160 V 560 H 1060" />
          <path d="M1120 270 V 330 H 1040" />
          <path d="M1160 620 V 690 H 1080" />
          <path d="M1500 430 H 1420 V 380 H 1340" />
        </g>
        <g fill="none" stroke="#6FBDB3" strokeOpacity="0.4">
          <rect x="1116" y="266" width="8" height="8" />
          <rect x="1056" y="556" width="8" height="8" />
          <rect x="1336" y="376" width="8" height="8" />
        </g>
        <g fill="#6FBDB3" fillOpacity="0.4">
          <circle cx="1036" cy="330" r="2.6" />
          <circle cx="1076" cy="690" r="2.6" />
          <circle cx="1266" cy="620" r="2.6" />
        </g>
      </svg>
      <div className="hero-vignette" />
    </div>
  );
}

function FrameworkCard() {
  return (
    <div className="relative mx-auto w-full max-w-[30rem] rounded-[1.75rem] border border-paper/10 bg-cream p-6 text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.75)] sm:p-8 lg:mr-0 lg:ml-auto">
      <div className="flex items-start justify-between gap-4">
        <p className="eyebrow text-bio">Framework index</p>
        <p className="font-serif text-[1.9rem] italic leading-none text-bio/80">Fig. 1</p>
      </div>
      <p className="mt-3 font-serif text-[1.35rem] leading-[1.22] tracking-[-0.01em] text-ink">
        Two substrates, one coupled loop.
      </p>

      <div className="mt-5 rounded-2xl border border-ink/10 bg-paper p-3">
        <div className="flex items-center gap-1.5">
          <MiniNode tone="bio" title="Carbon" sub="Biology" />
          <DoubleArrow className="h-2.5 w-4 shrink-0 text-ink/30" />
          <MiniNode tone="coupling" title="Coupling" sub="Feedback" />
          <DoubleArrow className="h-2.5 w-4 shrink-0 text-ink/30" />
          <MiniNode tone="silicon" title="Silicon" sub="Inference" />
        </div>
      </div>
      <p className="mt-3 font-sans text-[11.5px] leading-[1.6] text-muted">
        Figure 1 at a glance: human biological cognition and machine inference modules joined through iterative
        feedback channels.
      </p>

      <div className="my-6 h-px w-full bg-ink/10" />

      <h2 className="eyebrow text-muted">Five theoretical tenets</h2>
      <ol className="mt-2">
        {TENETS.map((tenet) => (
          <li key={tenet.id}>
            <a
              href={`#${tenet.id}`}
              className="group flex items-start gap-3.5 border-b border-ink/10 py-3.5 last:border-b-0"
            >
              <span className="w-5 shrink-0 pt-0.5 font-serif text-[1.1rem] italic leading-[1.3] text-bio">
                {tenet.numeral}
              </span>
              <span className="font-serif text-[1.02rem] leading-[1.38] text-ink transition-colors group-hover:text-bio">
                {tenet.title}
              </span>
              <ArrowUpRight className="mt-1 ml-auto h-3.5 w-3.5 shrink-0 text-ink/25 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bio" />
            </a>
          </li>
        ))}
      </ol>

      <a
        href="#corpus-callosum"
        className="group mt-5 inline-flex items-center gap-2 font-sans text-[12.5px] font-medium text-ink/70 transition-colors hover:text-bio"
      >
        The Synthetic Corpus Callosum
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
      </a>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-forest text-paper">
      <HeroBackdrop />

      <div className="relative mx-auto w-full max-w-[1320px] px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12 lg:pb-24 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <p className="eyebrow flex flex-wrap items-center gap-x-2.5 gap-y-1.5 tracking-[0.12em] text-paper/60 sm:gap-x-4 sm:tracking-[0.2em]">
                <span className="whitespace-nowrap text-acid">Perspective paper</span>
                <span aria-hidden="true" className="hidden h-px w-7 bg-paper/25 sm:block" />
                <span className="whitespace-nowrap">Human–AI co-evolution</span>
              </p>
              <span className="inline-flex items-center gap-2 rounded-full border border-clay/35 bg-clay/10 px-3 py-1.5 font-sans text-[11.5px] font-medium leading-none text-clay">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay" />
                Conceptual · not yet empirically tested
              </span>
            </div>

            <h1
              id="hero-title"
              className="mt-7 font-serif text-[clamp(3.2rem,7.4vw,6.5rem)] font-normal leading-[0.9] tracking-[-0.03em] text-paper"
            >
              <span className="block">Bio-Silicon</span>{" "}
              <span className="block italic text-acid">Synaptism</span>
            </h1>

            <p className="mt-6 max-w-[22ch] font-serif text-[clamp(1.5rem,2.7vw,2.2rem)] leading-[1.18] tracking-[-0.01em] text-paper/90">
              Core Philosophy &amp; Ontological Framework
            </p>

            <p className="mt-6 max-w-[56ch] font-serif text-[clamp(1.05rem,1.4vw,1.18rem)] leading-[1.7] text-paper/75">
              A conceptual cybernetic framework that treats biological cognition and artificial neural computation as
              an iteratively coupled information-processing system—extending neuroplastic principles to human–AI
              co-evolution.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#introduction"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-acid px-5 py-3 font-sans text-[13px] font-semibold tracking-[0.01em] text-forest transition-colors hover:bg-acid-soft focus-visible:outline-acid"
              >
                Read the framework
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
              <a
                href={DOI_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-sans text-[13px] font-medium text-paper/85 underline decoration-paper/30 underline-offset-[6px] transition-colors hover:text-acid hover:decoration-acid"
              >
                Source preprint at Zenodo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <dl className="mt-11 grid max-w-[44rem] grid-cols-1 gap-x-8 gap-y-5 border-t border-paper/15 pt-6 sm:grid-cols-[1.05fr_1fr]">
              <div>
                <dt className="eyebrow text-paper/50">Author</dt>
                <dd className="mt-2 font-serif text-[1.08rem] leading-[1.5] text-paper">
                  Faiz bin Suhaimi{" "}
                  <span className="whitespace-nowrap text-paper/65">
                    (ORCID:{" "}
                    <a
                      href={ORCID_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-paper/30 underline-offset-4 transition-colors hover:text-acid hover:decoration-acid"
                    >
                      0009-0007-9023-5370
                    </a>
                    )
                  </span>
                </dd>
                <dd className="mt-1.5 font-sans text-[12.5px] leading-relaxed text-paper/55">
                  Independent Cognitive Cybernetics Researcher
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-paper/50">Archival record</dt>
                <dd className="mt-2 font-serif text-[1.08rem] leading-[1.5] text-paper">
                  <DoiLink className="decoration-paper/30 hover:text-acid hover:decoration-acid" />
                </dd>
                <dd className="mt-1.5 font-sans text-[12.5px] leading-relaxed text-paper/55">
                  Zenodo Open Science · December 2026 · CC BY 4.0
                </dd>
              </div>
            </dl>
          </div>

          <aside aria-label="Framework at a glance" className="lg:col-span-5">
            <FrameworkCard />
          </aside>
        </div>
      </div>
    </section>
  );
}
