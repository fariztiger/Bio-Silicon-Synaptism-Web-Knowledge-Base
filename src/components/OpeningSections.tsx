import type { ReactNode } from "react";
import { ABSTRACT, KEYWORDS } from "@/data/content";
import { SectionIntro, SectionShell } from "./ui";

/* ------------------------------------------------------------------ */
/* Abstract band                                                       */
/* ------------------------------------------------------------------ */

export function AbstractBand() {
  return (
    <section aria-labelledby="abstract-heading" className="border-b border-ink/10 bg-cream">
      <div className="mx-auto grid w-full max-w-[1320px] gap-6 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-16">
        <div className="lg:col-span-2">
          <p className="eyebrow flex items-center gap-3 text-bio">
            <span aria-hidden="true" className="h-px w-6 bg-bio/50" />
            Abstract
          </p>
          <p className="mt-3 max-w-[22ch] font-sans text-[12px] leading-relaxed text-muted">
            Reproduced from the preprint
            <br />
            <span className="italic">Suhaimi, 2026</span>
          </p>
        </div>
        <div className="lg:col-span-10">
          <h2 id="abstract-heading" className="sr-only">
            Abstract
          </h2>
          <p className="max-w-[84ch] font-serif text-[clamp(1.08rem,1.55vw,1.32rem)] leading-[1.62] tracking-[-0.005em] text-ink/90">
            {ABSTRACT}
          </p>
          <div className="mt-7 flex flex-col gap-3 border-t border-ink/10 pt-5 sm:flex-row sm:gap-5">
            <p className="eyebrow shrink-0 pt-1.5 text-muted">Keywords</p>
            <ul className="flex flex-wrap gap-2">
              {KEYWORDS.map((keyword) => (
                <li key={keyword}>
                  <span className="inline-flex rounded-full border border-ink/10 bg-paper px-3 py-1 font-sans text-[12px] leading-[1.55] text-ink/75">
                    {keyword}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 01 · Introduction                                                   */
/* ------------------------------------------------------------------ */

function DichotomyCard({
  index,
  latin,
  title,
  description,
  tone,
}: {
  index: string;
  latin: string;
  title: string;
  description: string;
  tone: "bio" | "silicon";
}) {
  const latinColor = tone === "bio" ? "text-bio" : "text-silicon";
  const bar = tone === "bio" ? "bg-bio" : "bg-silicon";

  return (
    <div className="rounded-2xl border border-ink/10 bg-cream p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <span className={`eyebrow ${latinColor}`}>{index}</span>
        <span aria-hidden="true" className={`h-1 w-8 rounded-full ${bar}`} />
      </div>
      <p className={`mt-4 font-serif text-[1.35rem] italic leading-none ${latinColor}`}>{latin}</p>
      <p className="mt-3 font-serif text-[1.2rem] leading-[1.2] tracking-[-0.005em] text-ink">{title}</p>
      <p className="mt-1.5 font-sans text-[13px] leading-[1.5] text-muted">{description}</p>
    </div>
  );
}

function Lineage({
  year,
  authors,
  work,
  children,
}: {
  year: string;
  authors: string;
  work: string;
  children: ReactNode;
}) {
  return (
    <li className="relative border-l border-ink/15 pb-7 pl-5 last:pb-0">
      <span aria-hidden="true" className="absolute top-[0.45rem] -left-[3px] h-1.5 w-1.5 rounded-full bg-bio" />
      <p className="font-mono text-[10.5px] tracking-[0.16em] text-bio">{year}</p>
      <p className="mt-1.5 font-serif text-[1.05rem] leading-[1.35] text-ink">
        {authors} <span className="text-muted">·</span> <em className="italic">{work}</em>
      </p>
      <p className="mt-2 font-sans text-[13px] leading-[1.65] text-ink/75">{children}</p>
    </li>
  );
}

export function IntroSection() {
  return (
    <SectionShell id="introduction" bg="paper">
      <SectionIntro
        index="01"
        kicker="Introduction"
        title={
          <>
            Transcending the <em className="italic text-bio">instrumental dichotomy</em>
          </>
        }
        lead="Much public and technical commentary on artificial intelligence still defaults to a Cartesian division between an autonomous human mind and a passive algorithmic tool. Bio-Silicon Synaptism begins by rejecting that division and re-examining human–machine interaction through adaptive cybernetic network dynamics."
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="eyebrow text-muted">The Cartesian default</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <DichotomyCard
              index="A"
              latin="res cogitans"
              title="Human operator"
              description="Autonomous conscious mind"
              tone="bio"
            />
            <DichotomyCard
              index="B"
              latin="res extensa"
              title="Algorithmic hardware"
              description="Passive mechanical extension"
              tone="silicon"
            />
          </div>

          <div className="mt-8 space-y-5 font-serif text-[1.06rem] leading-[1.75] text-ink/85">
            <p>
              The default picture treats the human operator as the autonomous conscious mind and algorithmic
              hardware as mere mechanical extension. Early cybernetics and systems theory rejected that separation:
              feedback, control, and information transmission were shown to adhere to shared principles across
              physiological and electromechanical systems.
            </p>
            <p>
              Bio-Silicon Synaptism re-examines human–machine interaction through adaptive cybernetic network
              dynamics. It analyses how sustained, iterative exchanges between situated human reasoning and
              high-dimensional vector spaces establish coupled feedback loops that shape human analytical workflows
              and transient model activation contexts.
            </p>
          </div>

          <blockquote className="mt-8 border-l-2 border-bio/70 pl-5">
            <p className="font-serif text-[clamp(1.2rem,1.9vw,1.45rem)] italic leading-[1.5] text-ink/90">
              “Neither cognitive modality attains its full systemic utility in isolation.”
            </p>
            <footer className="mt-2 font-sans text-[12px] text-muted">
              Concluding perspective, <cite className="not-italic">Suhaimi (2026)</cite>
            </footer>
          </blockquote>
        </div>

        <aside className="lg:col-span-5" aria-labelledby="lineages-heading">
          <div className="rounded-2xl border border-ink/10 bg-cream p-6 sm:p-8">
            <p className="eyebrow text-bio">Antecedents</p>
            <h3
              id="lineages-heading"
              className="mt-3 font-serif text-[clamp(1.6rem,2.2vw,2rem)] leading-[1.12] tracking-[-0.01em] text-ink"
            >
              Three lineages that reject the division
            </h3>

            <ol className="mt-6">
              <Lineage year="1948" authors="Norbert Wiener" work="Cybernetics">
                Feedback, control, and information transmission adhere to shared mathematical principles across
                physiological and electromechanical systems.
              </Lineage>
              <Lineage year="1960" authors="J. C. R. Licklider" work="Man-Computer Symbiosis">
                A cooperative coupling in which human minds set goals, formulate hypotheses, and conduct qualitative
                evaluations, while digital processors execute high-speed systematic retrieval and mathematical
                modeling.
              </Lineage>
              <Lineage year="1998" authors="Andy Clark &amp; David Chalmers" work="The Extended Mind">
                Cognitive processes can be understood as coupled systems that incorporate external instruments into
                functional loops.
              </Lineage>
            </ol>

            <p className="mt-6 border-t border-ink/10 pt-4 font-sans text-[12px] leading-[1.65] text-muted">
              Full citations for all three lineages appear in{" "}
              <a
                href="#references"
                className="underline decoration-ink/25 underline-offset-4 transition-colors hover:text-bio"
              >
                References
              </a>
              .
            </p>
          </div>
        </aside>
      </div>
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* 02 · Historical foundations                                         */
/* ------------------------------------------------------------------ */

function Mechanism({
  number,
  title,
  citation,
  children,
}: {
  number: string;
  title: string;
  citation: string;
  children: ReactNode;
}) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-ink/10 bg-paper p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="eyebrow text-bio">{number}</span>
        <span className="font-serif text-[0.95rem] italic leading-snug text-muted">{citation}</span>
      </div>
      <h3 className="mt-3 font-serif text-[clamp(1.3rem,1.9vw,1.55rem)] leading-[1.15] tracking-[-0.01em] text-ink">
        {title}
      </h3>
      <p className="mt-2.5 font-sans text-[13.5px] leading-[1.7] text-ink/78">{children}</p>
    </article>
  );
}

export function FoundationsSection() {
  return (
    <SectionShell id="foundations" bg="cream">
      <SectionIntro
        index="02"
        kicker="Historical foundations"
        title={
          <>
            From Hebbian co-activation to <em className="italic text-bio">network adaptation</em>
          </>
        }
        lead="The framework draws its organizing analogies from neurophysiology: associative co-activation, spike-timing-dependent plasticity, homeostatic scaling, and structural pruning."
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="font-serif text-[1.06rem] leading-[1.75] text-ink/85">
            In 1949, neuropsychologist Donald O. Hebb proposed a qualitative physiological rule for associative
            learning: when an axon of cell A repeatedly assists in firing cell B, metabolic or structural growth
            processes occur such that A’s efficacy in triggering B increases. In connectionist and computational
            modeling, the postulate was later formalized through generalized correlation expressions.
          </p>

          <figure className="mt-7 border-l-2 border-bio/70 pl-5">
            <blockquote className="font-serif text-[clamp(1.5rem,2.5vw,2rem)] italic leading-[1.25] tracking-[-0.01em] text-ink">
              “cells that fire together, wire together”
            </blockquote>
            <figcaption className="mt-3 font-sans text-[12.5px] leading-relaxed text-muted">
              Carla Shatz (1992), summarizing Hebb’s co-activation intuition.
            </figcaption>
          </figure>

          <p className="mt-7 font-serif text-[1.06rem] leading-[1.75] text-ink/85">
            Modern cellular neurobiology has demonstrated that physiological network adaptation involves distinct,
            multifaceted mechanisms. Four are central to the framework’s vocabulary.
          </p>
        </div>

        <div className="lg:col-span-5">
          <figure className="h-full rounded-2xl bg-forest p-6 text-paper sm:p-8">
            <figcaption className="eyebrow text-acid">Hebb’s associative postulate</figcaption>
            <div
              role="img"
              aria-label="Delta w sub i j equals eta times x sub i times x sub j"
              className="mt-7 flex flex-wrap items-baseline gap-x-2.5 gap-y-3 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-none tracking-[-0.02em] text-paper"
            >
              <span aria-hidden="true" className="italic">
                Δw
              </span>
              <sub aria-hidden="true" className="text-[0.44em] not-italic text-paper/70">
                ij
              </sub>
              <span aria-hidden="true">=</span>
              <span aria-hidden="true">η</span>
              <span aria-hidden="true" className="text-paper/45">
                ·
              </span>
              <span aria-hidden="true" className="italic">
                x
              </span>
              <sub aria-hidden="true" className="text-[0.44em] not-italic text-paper/70">
                i
              </sub>
              <span aria-hidden="true" className="text-paper/45">
                ·
              </span>
              <span aria-hidden="true" className="italic">
                x
              </span>
              <sub aria-hidden="true" className="text-[0.44em] not-italic text-paper/70">
                j
              </sub>
            </div>
            <p className="mt-7 border-t border-paper/12 pt-5 font-sans text-[13px] leading-[1.75] text-paper/70">
              Δw<sub>ij</sub> represents synaptic weight modification between units x<sub>i</sub> and x<sub>j</sub>,
              scaled by learning rate η.
            </p>
          </figure>
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-12">
        <Mechanism number="01" title="Spike-Timing-Dependent Plasticity" citation="Markram et al., 1997; Bi & Poo, 1998">
          Confirmed by Markram et al. (1997) and Bi &amp; Poo (1998), the millisecond temporal sequence of action
          potentials determines structural outcomes: pre-synaptic spiking preceding post-synaptic firing induces
          long-term potentiation (LTP), whereas inverted temporal order induces long-term depression (LTD).
        </Mechanism>
        <Mechanism number="02" title="Homeostatic Synaptic Scaling" citation="Turrigiano et al., 1998">
          Central networks maintain stability against runaway positive feedback through autonomous homeostatic
          scaling, adjusting quantal synaptic amplitudes to stabilize mean firing rates.
        </Mechanism>
        <Mechanism number="03" title="Structural Developmental Pruning" citation="Huttenlocher, 1979; Chechik et al., 1998">
          Independent of functional scaling, biological networks eliminate inactive or inefficient dendritic spines,
          optimizing metabolic efficiency and network signal-to-noise ratios.
        </Mechanism>
        <Mechanism number="04" title="Cell Assemblies" citation="Hebb, 1949">
          Dispersed neuronal groups cohere through persistent temporal patterns, forming functional circuits
          capable of collective computation.
        </Mechanism>
      </div>

      <p className="mt-8 max-w-[78ch] border-t border-ink/10 pt-5 font-sans text-[12.5px] leading-[1.7] text-muted">
        Bio-Silicon Synaptism uses these principles as organizing analogies rather than as a demonstrated
        equivalence across biological and semiconductor physics. See{" "}
        <a href="#scope" className="underline decoration-ink/25 underline-offset-4 transition-colors hover:text-bio">
          Scope and limitations
        </a>
        .
      </p>
    </SectionShell>
  );
}
