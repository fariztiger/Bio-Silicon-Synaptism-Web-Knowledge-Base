import type { ReactNode } from "react";
import { TAXONOMY_ROWS, TENETS } from "@/data/content";
import { ArrowDown } from "./Icons";
import { SectionIntro, SectionShell } from "./ui";

const INSET = "h-full rounded-2xl border border-ink/10 bg-cream p-5 sm:p-6";

/* ------------------------------------------------------------------ */
/* Shared tenet layout                                                 */
/* ------------------------------------------------------------------ */

type TenetArticleProps = {
  id: string;
  numeral: string;
  analogy: string;
  source: string;
  title: string;
  children: ReactNode;
  inset: ReactNode;
};

function TenetArticle({ id, numeral, analogy, source, title, children, inset }: TenetArticleProps) {
  return (
    <article id={id} className="grid gap-7 border-t border-ink/15 pt-10 md:grid-cols-12 md:gap-10 md:pt-12">
      <header className="md:col-span-3">
        <div aria-hidden="true" className="flex items-center gap-4 md:block">
          <span className="font-serif text-[clamp(3.1rem,5vw,4.4rem)] font-light leading-[0.8] tracking-[-0.03em] text-bio">
            {numeral}
          </span>
          <span className="block h-px w-12 bg-bio/40 md:mt-7" />
        </div>
        <p className="eyebrow mt-6 text-muted">Tenet {numeral}</p>
        <dl className="mt-3 space-y-2.5 font-sans text-[12.5px] leading-[1.55]">
          <div>
            <dt className="eyebrow text-[9px] text-ink/45">Analogy</dt>
            <dd className="mt-1 text-ink/75">{analogy}</dd>
          </div>
          <div>
            <dt className="eyebrow text-[9px] text-ink/45">Source</dt>
            <dd className="mt-1 text-ink/75">{source}</dd>
          </div>
        </dl>
      </header>

      <div className="md:col-span-9">
        <h3 className="max-w-[26ch] font-serif text-[clamp(1.9rem,3.1vw,2.75rem)] leading-[1.08] tracking-[-0.015em] text-ink">
          {title}
        </h3>
        <div className="mt-6 grid gap-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
          <div className="space-y-4 font-serif text-[1.06rem] leading-[1.75] text-ink/85">{children}</div>
          <div>{inset}</div>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Tenet insets                                                        */
/* ------------------------------------------------------------------ */

function InsetOne() {
  return (
    <div className={INSET}>
      <p className="eyebrow text-muted">Concurrent evaluation</p>
      <div className="mt-4 grid gap-2">
        <div className="rounded-xl border border-ink/10 bg-paper px-3.5 py-2.5 font-sans text-[13px] leading-snug text-ink">
          Human domain intuition
        </div>
        <div className="rounded-xl border border-ink/10 bg-paper px-3.5 py-2.5 font-sans text-[13px] leading-snug text-ink">
          Automated retrieval
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <span aria-hidden="true" className="h-px flex-1 bg-ink/15" />
        <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">concurrently</span>
        <span aria-hidden="true" className="h-px flex-1 bg-ink/15" />
      </div>
      <div className="mt-3 rounded-xl bg-bio px-3.5 py-3 text-center font-serif text-[1rem] leading-snug text-cream">
        An identical problem manifold
      </div>
      <p className="mt-4 border-t border-ink/10 pt-4 font-sans text-[12.5px] leading-[1.65] text-muted">
        The tenet replaces passive task delegation with synchronous interactive iteration.
      </p>
    </div>
  );
}

function InsetTwo() {
  return (
    <div className={INSET}>
      <p className="eyebrow text-muted">Process order</p>
      <ol className="mt-4 space-y-4">
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-mono text-[10px] tracking-[0.12em] text-bio">01</span>
          <div>
            <p className="font-sans text-[13px] font-medium leading-snug text-ink">
              Problem formulation &amp; boundary setting
            </p>
            <p className="mt-1 font-serif text-[0.95rem] italic leading-snug text-muted">
              Rigorous human framing, prior to inference
            </p>
          </div>
        </li>
        <li className="flex gap-3">
          <span className="mt-0.5 shrink-0 font-mono text-[10px] tracking-[0.12em] text-bio">02</span>
          <div>
            <p className="font-sans text-[13px] font-medium leading-snug text-ink">Automated inference</p>
            <p className="mt-1 font-serif text-[0.95rem] italic leading-snug text-muted">
              Search constrained by an upfront specification
            </p>
          </div>
        </li>
      </ol>
      <div className="mt-5 rounded-xl border border-ink/10 bg-paper p-4">
        <p className="font-serif text-[1rem] leading-[1.55] text-ink">
          Upfront specification constrains search entropy and mitigates task drift.
        </p>
      </div>
    </div>
  );
}

function InsetThree() {
  return (
    <div className="h-full rounded-2xl bg-forest p-5 text-paper sm:p-6">
      <p className="eyebrow text-acid">Parameter invariance</p>
      <p
        role="img"
        aria-label="Delta theta equals zero"
        className="mt-4 font-serif text-[clamp(2.4rem,4vw,3.1rem)] font-light leading-none tracking-[-0.02em] text-paper"
      >
        Δθ <span className="text-acid">= 0</span>
      </p>
      <p className="mt-4 font-sans text-[12.5px] leading-[1.65] text-paper/65">
        Model parameters remain strictly static during inference.
      </p>
      <dl className="mt-5 space-y-4 border-t border-paper/12 pt-4">
        <div>
          <dt className="eyebrow text-[9px] text-paper/45">Machine side</dt>
          <dd className="mt-1.5 font-serif text-[1rem] leading-[1.5] text-paper/90">
            Transient in-context activations, mediated within the KV-cache.
          </dd>
        </div>
        <div>
          <dt className="eyebrow text-[9px] text-paper/45">Human side</dt>
          <dd className="mt-1.5 font-serif text-[1rem] leading-[1.5] text-paper/90">
            An external cognitive scaffold that reinforces formal logic decomposition and explicit hypothesis
            testing.
          </dd>
        </div>
      </dl>
    </div>
  );
}

function InsetFour() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="rounded-2xl border border-silicon/20 bg-silicon-soft p-5 sm:p-6">
        <p className="eyebrow text-silicon">Assigned to silicon</p>
        <p className="mt-3 font-serif text-[1.3rem] leading-tight tracking-[-0.01em] text-ink">
          Computational parsing
        </p>
      </div>
      <div aria-hidden="true" className="flex justify-center py-0.5">
        <ArrowDown className="h-4 w-4 text-ink/30" />
      </div>
      <div className="rounded-2xl border border-bio/20 bg-bio-soft p-5 sm:p-6">
        <p className="eyebrow text-bio">Intentionally exercised and maintained</p>
        <ul className="mt-3 space-y-1.5 font-serif text-[1.05rem] leading-snug text-ink">
          <li>Critical validation</li>
          <li>Counterfactual reasoning</li>
          <li>Normative judgment</li>
        </ul>
      </div>
    </div>
  );
}

function InsetFive() {
  return (
    <div className="h-full rounded-2xl border border-bio/20 bg-bio-soft p-5 sm:p-6">
      <p className="eyebrow text-bio">Epistemic caution</p>
      <p className="mt-3 font-serif text-[clamp(1.35rem,2.1vw,1.6rem)] leading-[1.2] tracking-[-0.01em] text-ink">
        “Collaborative superiority is not an inevitable outcome.”
      </p>
      <p className="mt-3 font-sans text-[12.5px] leading-[1.65] text-ink/70">
        Human–AI teams frequently underperform the best solo agent.
      </p>
      <ul className="mt-4 space-y-2 font-serif text-[1.02rem] leading-snug text-ink/85">
        {["Communication overhead", "Misplaced trust", "Mutual error amplification"].map((item) => (
          <li key={item} className="flex gap-2.5">
            <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-bio/60" />
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-5 border-t border-bio/20 pt-4">
        <p className="eyebrow text-bio">Where gains may emerge</p>
        <p className="mt-2 font-serif text-[1.02rem] leading-[1.5] text-ink">
          High-entropy exploratory analysis with expert human oversight.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 03 · The five tenets                                                */
/* ------------------------------------------------------------------ */

export function TenetsSection() {
  return (
    <SectionShell id="tenets" bg="paper">
      <SectionIntro
        index="03"
        kicker="The framework"
        title={
          <>
            The five tenets of <em className="italic text-bio">Bio-Silicon Synaptism</em>
          </>
        }
        lead="The framework formulates five theoretical tenets by analogy to neurophysiological principles. Each is a proposition for investigation, not a finding from controlled empirical trials."
      />

      <nav aria-label="Jump to a tenet" className="mb-10 flex flex-wrap gap-2.5 lg:mb-14">
        {TENETS.map((tenet) => (
          <a
            key={tenet.id}
            href={`#${tenet.id}`}
            className="group inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-cream px-3.5 py-2 font-sans text-[12.5px] font-medium leading-none text-ink/80 transition-colors hover:border-bio/50 hover:text-bio"
          >
            <span className="font-serif text-[15px] italic leading-none text-bio">{tenet.numeral}</span>
            {tenet.navLabel}
          </a>
        ))}
      </nav>

      <div className="space-y-14 lg:space-y-20">
        <TenetArticle
          id="tenet-1"
          numeral="I"
          analogy={TENETS[0].analogy}
          source={TENETS[0].source}
          title={TENETS[0].title}
          inset={<InsetOne />}
        >
          <p>
            Extending Shatz’s associative phrase as a functional metaphor—
            <em className="italic">cells that fire together, wire together</em>—the first tenet concerns the
            conditions under which analysis is produced. Unassisted biological reasoning encounters working-memory
            constraints, whereas automated generative inference lacks situated real-world stakes.
          </p>
          <p>
            High-coherence analytical workflows emerge when human domain intuition and automated retrieval{" "}
            <span className="underline decoration-bio/40 decoration-2 underline-offset-[5px]">
              concurrently evaluate an identical problem manifold
            </span>
            . Passive task delegation is replaced by synchronous interactive iteration.
          </p>
        </TenetArticle>

        <TenetArticle
          id="tenet-2"
          numeral="II"
          analogy={TENETS[1].analogy}
          source={TENETS[1].source}
          title={TENETS[1].title}
          inset={<InsetTwo />}
        >
          <p>
            By analogy to the temporal sequence that governs STDP, structured interaction depends on process order:
            rigorous human problem formulation and boundary setting should precede automated inference.
          </p>
          <p>
            Hallucination remains an inherent feature of autoregressive next-token sampling over compressed
            distributions. Comprehensive upfront prompt specification constrains search entropy, mitigating task
            drift.
          </p>
        </TenetArticle>

        <TenetArticle
          id="tenet-3"
          numeral="III"
          analogy={TENETS[2].analogy}
          source={TENETS[2].source}
          title={TENETS[2].title}
          inset={<InsetThree />}
        >
          <p>
            System coupling inevitably impacts both nodes. During inference, model parameters remain strictly static
            (<span className="font-serif italic">Δθ = 0</span>); adaptive flexibility is mediated entirely via
            transient in-context activations within the KV-cache.
          </p>
          <p>
            Concurrently, regular interaction with structured outputs provides an external cognitive scaffold
            (Clark &amp; Chalmers, 1998) that reinforces human habits of formal logic decomposition and explicit
            hypothesis testing.
          </p>
        </TenetArticle>

        <TenetArticle
          id="tenet-4"
          numeral="IV"
          analogy={TENETS[3].analogy}
          source={TENETS[3].source}
          title={TENETS[3].title}
          inset={<InsetFour />}
        >
          <p>
            Paralleling biological network pruning and homeostatic stability (Turrigiano et al., 1998), hybrid
            cognitive workflows require active boundary defense. Indiscriminate over-reliance on automated inference
            risks cognitive complacency and the atrophy of foundational domain skills.
          </p>
          <p>
            Sustainable collaboration mandates deliberate separation: computational parsing is assigned to silicon,
            while critical validation, counterfactual reasoning, and normative judgment are intentionally exercised
            and maintained.
          </p>
        </TenetArticle>

        <TenetArticle
          id="tenet-5"
          numeral="V"
          analogy={TENETS[4].analogy}
          source={TENETS[4].source}
          title={TENETS[4].title}
          inset={<InsetFive />}
        >
          <p>
            By analogy to Hebbian cell assemblies, coordinated human–AI teams can function as distributed
            collaborative units. Yet collaborative superiority is not an inevitable outcome: meta-analytic evidence
            cited in the preprint (Vaccaro et al., 2024) indicates that human–AI teams frequently underperform the
            best solo agent due to communication overhead, misplaced trust, or mutual error amplification.
          </p>
          <p>
            Collaborative assemblies may therefore, under specific task configurations—particularly high-entropy
            exploratory analysis with expert human oversight—achieve performance gains unattainable by either
            participant alone.
          </p>
        </TenetArticle>
      </div>

      <p className="mt-10 max-w-[78ch] border-t border-ink/10 pt-5 font-sans text-[12.5px] leading-[1.7] text-muted">
        These tenets are theoretical propositions. The preprint states that they have not been subjected to
        controlled empirical trials; see{" "}
        <a href="#scope" className="underline decoration-ink/25 underline-offset-4 transition-colors hover:text-bio">
          Scope and limitations
        </a>
        .
      </p>
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* 04 · Substrate taxonomy                                             */
/* ------------------------------------------------------------------ */

export function TaxonomySection() {
  return (
    <SectionShell id="taxonomy" bg="deep">
      <SectionIntro
        index="04"
        kicker="Substrate taxonomy"
        title={
          <>
            A systematic taxonomy of <em className="italic text-bio">substrate modalities</em>
          </>
        }
        lead="Table 1 compares biological neurobiology with digital semiconductor hardware, and the coupled system they form, across six attributes."
      />

      <figure className="w-full max-w-full overflow-hidden rounded-2xl border border-ink/10 bg-cream">
        <div
          role="group"
          aria-label="Table 1: scroll horizontally on narrow screens"
          tabIndex={0}
          className="w-full max-w-full overflow-x-auto [scrollbar-width:thin]"
        >
          <table className="w-full min-w-[58rem] border-collapse text-left align-top">
            <caption className="sr-only">
              Table 1. Computational taxonomy across physical substrates.
            </caption>
            <thead className="bg-forest text-paper">
              <tr>
                <th
                  scope="col"
                  className="w-[17%] px-5 py-5 align-bottom font-mono text-[10px] font-normal uppercase tracking-[0.18em] text-paper/55"
                >
                  Taxonomic attribute
                </th>
                <th scope="col" className="w-[25%] px-5 py-5 align-bottom">
                  <span className="block font-serif text-[1.15rem] font-normal leading-tight text-paper">
                    Carbon modality
                  </span>
                  <span className="mt-1 block font-sans text-[11.5px] text-paper/55">Human mind</span>
                </th>
                <th scope="col" className="w-[25%] px-5 py-5 align-bottom">
                  <span className="block font-serif text-[1.15rem] font-normal leading-tight text-paper">
                    Silicon modality
                  </span>
                  <span className="mt-1 block font-sans text-[11.5px] text-paper/55">Inference accelerator</span>
                </th>
                <th scope="col" className="w-[33%] px-5 py-5 align-bottom">
                  <span className="block font-serif text-[1.15rem] font-normal leading-tight text-acid">
                    Bio-Silicon Synaptism
                  </span>
                  <span className="mt-1 block font-sans text-[11.5px] text-paper/55">Coupled system</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {TAXONOMY_ROWS.map((row) => (
                <tr key={row.attribute} className="border-t border-ink/10 align-top">
                  <th
                    scope="row"
                    className="px-5 py-5 font-mono text-[10.5px] font-normal uppercase leading-[1.65] tracking-[0.16em] text-bio"
                  >
                    {row.attribute}
                  </th>
                  <td className="px-5 py-5 font-serif text-[1rem] leading-[1.6] text-ink/85">{row.carbon}</td>
                  <td className="px-5 py-5 font-serif text-[1rem] leading-[1.6] text-ink/85">{row.silicon}</td>
                  <td className="bg-acid-soft/40 px-5 py-5 font-serif text-[1rem] leading-[1.6] text-ink/90">
                    {row.coupled}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <figcaption className="border-t border-ink/10 px-5 py-4 font-sans text-[12px] leading-relaxed text-muted">
          <span className="font-medium text-ink/80">Table 1.</span> Computational taxonomy across physical
          substrates, reproduced from the preprint. The table scrolls horizontally on narrow screens.
        </figcaption>
      </figure>
    </SectionShell>
  );
}
