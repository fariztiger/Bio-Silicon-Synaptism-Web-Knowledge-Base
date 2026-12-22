import { QUOTE } from "@/data/content";
import { SectionIntro, SectionShell } from "./ui";

/* ------------------------------------------------------------------ */
/* 06 · Synthetic Corpus Callosum (Figure 2)                           */
/* ------------------------------------------------------------------ */

function ModuleCard({
  eyebrow,
  title,
  accent,
  items,
}: {
  eyebrow: string;
  title: string;
  accent: "bio" | "silicon";
  items: readonly string[];
}) {
  const accentText = accent === "bio" ? "text-bio" : "text-silicon";
  const dot = accent === "bio" ? "bg-bio/70" : "bg-silicon/70";

  return (
    <div className="relative z-10 h-full rounded-2xl border border-ink/10 bg-cream p-5 sm:p-6">
      <p className={`eyebrow ${accentText}`}>{eyebrow}</p>
      <h3 className="mt-3 font-serif text-[clamp(1.5rem,2.2vw,1.85rem)] leading-[1.1] tracking-[-0.01em] text-ink">
        {title}
      </h3>
      <ul className="mt-4 space-y-2 font-sans text-[13px] leading-[1.6] text-ink/80">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5">
            <span aria-hidden="true" className={`mt-[0.55em] h-1 w-1 shrink-0 rounded-full ${dot}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Role({
  label,
  text,
  accent,
}: {
  label: string;
  text: string;
  accent: "bio" | "silicon" | "neutral";
}) {
  const labelColor =
    accent === "bio" ? "text-bio" : accent === "silicon" ? "text-silicon" : "text-ink/55";

  return (
    <div>
      <p className={`eyebrow ${labelColor}`}>{label}</p>
      <p className="mt-2 font-sans text-[13px] leading-[1.65] text-ink/75">{text}</p>
    </div>
  );
}

const EVALUATIVE_ITEMS = [
  "Normative teleology & goals",
  "Qualitative context evaluation",
  "Critical empirical verification",
  "Problem scoping & ethics",
] as const;

const GENERATIVE_ITEMS = [
  "High-dimensional vector search",
  "Syntactic pattern traversal",
  "In-context candidate synthesis",
  "Scalable matrix evaluation",
] as const;

export function CorpusCallosumSection() {
  return (
    <SectionShell id="corpus-callosum" bg="cream">
      <SectionIntro
        index="06"
        kicker="Functional metaphor"
        title={
          <>
            The <em className="italic text-bio">Synthetic Corpus Callosum</em>
          </>
        }
        lead="An engineering metaphor for the operational division of labor between evaluative and generative modules, offered without relying on folk-psychological myths about lateralized hemisphere functions."
      />

      <figure>
        <div className="rounded-[2rem] border border-ink/10 bg-paper p-5 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <p className="eyebrow text-muted">Figure 2 · Functional schematic</p>
            <p className="font-sans text-[11.5px] leading-[1.6] text-muted">
              Information flow between evaluative agency and automated synthesis.
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_15rem_minmax(0,1fr)] lg:items-stretch">
            <ModuleCard
              eyebrow="Evaluative module"
              title="Situated human operator"
              accent="bio"
              items={EVALUATIVE_ITEMS}
            />

            <div className="relative flex items-center justify-center py-2 lg:px-3">
              <span
                aria-hidden="true"
                className="absolute top-[32%] -right-4 -left-4 hidden h-px border-t border-dashed border-ink/25 lg:block"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-[32%] -right-4 -left-4 hidden h-px border-t border-dashed border-ink/25 lg:block"
              />
              <div className="relative z-10 w-full max-w-[15rem] rounded-2xl border border-acid/25 bg-forest px-5 py-4 text-center text-paper shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)]">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-acid">
                  Communicative conduit
                </p>
                <p className="mt-2 font-serif text-[0.98rem] italic leading-snug text-paper/80">
                  Prompt / Response feedback loop
                </p>
              </div>
            </div>

            <ModuleCard
              eyebrow="Generative module"
              title="Inference accelerator model"
              accent="silicon"
              items={GENERATIVE_ITEMS}
            />
          </div>

          <div className="mt-8 grid gap-5 border-t border-ink/10 pt-6 md:grid-cols-3 md:gap-7">
            <Role
              accent="bio"
              label="Human evaluative node"
              text="Framing module: defining salience, formulating research questions, identifying ethical constraints, and validating factual integrity."
            />
            <Role
              accent="silicon"
              label="Artificial computational model"
              text="Associative retrieval module: navigating high-dimensional latent spaces and generating structural variants across extensive contexts."
            />
            <Role
              accent="neutral"
              label="Interactive interface"
              text="Communicative conduit: the channel coordinating feedback between human intent and automated retrieval."
            />
          </div>
        </div>

        <figcaption className="mt-4 max-w-[88ch] font-sans text-[12.5px] leading-[1.7] text-muted">
          <span className="font-medium text-ink/80">Figure 2.</span> Functional schematic of the Synthetic Corpus
          Callosum metaphor, representing information flow between human evaluative agency and automated synthesis.
        </figcaption>
      </figure>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="font-serif text-[1.06rem] leading-[1.75] text-ink/85">
            In mammalian neuroanatomy, the corpus callosum functions as a dense tract facilitating cross-hemispheric
            communication. Classic split-brain investigations (Sperry, 1968; Gazzaniga, 2000) demonstrated that
            severing this conduit impairs inter-hemispheric signaling, illustrating that complex multi-modal
            behaviors rely upon coordinated communicative exchange between specialized structures.
          </p>
          <p className="mt-4 font-serif text-[1.06rem] leading-[1.75] text-ink/85">
            Within the metaphor, the interactive interface is the communicative conduit: the channel coordinating
            feedback between human intent and automated retrieval. The conduit is functional, not anatomical—a way
            to structure the division of labor between framing and associative synthesis.
          </p>
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-ink/10 bg-paper p-6 sm:p-7">
            <p className="eyebrow text-bio">Why a metaphor?</p>
            <p className="mt-3 max-w-[48ch] font-serif text-[1.05rem] leading-[1.7] text-ink/85">
              The corpus callosum is invoked for its function as a dense communicative conduit. It is an
              engineering metaphor for the operational division of labor, not a claim about lateralized brain
              function or about the internal architecture of either substrate.
            </p>
          </div>
        </aside>
      </div>
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* 07 · Scope and limitations                                          */
/* ------------------------------------------------------------------ */

const WORKFLOWS = [
  "Unassisted human baselines",
  "Passive automated delegation",
  "Synchronous iterative collaboration",
] as const;

const WORKFLOW_LETTERS = ["A", "B", "C"] as const;

export function ScopeSection() {
  return (
    <SectionShell id="scope" bg="paper">
      <SectionIntro
        index="07"
        kicker="Scope and evidence"
        title={
          <>
            A conceptual framework,{" "}
            <em className="italic text-bio">not a demonstrated equivalence</em>
          </>
        }
        lead="The preprint is explicit about its epistemic status: the Hebbian mapping is an organizing cybernetic analogy, and the five tenets have not been subjected to controlled empirical trials."
      />

      <div className="mb-8 flex flex-wrap gap-2.5">
        <span className="inline-flex items-center gap-2 rounded-full border border-bio/20 bg-bio-soft px-3 py-1.5 font-sans text-[12px] font-medium leading-none text-bio">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-bio" />
          Conceptual framework
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-bio/20 bg-bio-soft px-3 py-1.5 font-sans text-[12px] font-medium leading-none text-bio">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-bio" />
          Not yet empirically tested
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream px-3 py-1.5 font-sans text-[12px] font-medium leading-none text-ink/70">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink/35" />
          Collaborative gains conditioned, not automatic
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="space-y-5 font-serif text-[1.06rem] leading-[1.75] text-ink/85">
            <p>
              This paper is conceptual. The Hebbian mapping functions as an organizing cybernetic analogy rather
              than a demonstrated equivalence across biological and semiconductor physics, and the five tenets
              formulated herein have not been subjected to controlled empirical trials.
            </p>
            <p>
              Furthermore, as empirical syntheses demonstrate (e.g., Vaccaro et al., 2024), human–AI collaboration
              does not universally guarantee synergistic outcomes and frequently introduces coordination loss or
              cognitive complacency.
            </p>
            <p>
              Tenet V therefore treats collaborative gain as conditioned rather than automatic: specific task
              configurations and expert human oversight remain part of the claim.
            </p>
          </div>
        </div>

        <aside className="lg:col-span-5" aria-labelledby="research-agenda-heading">
          <div className="h-full rounded-2xl bg-forest p-6 text-paper sm:p-8">
            <p className="eyebrow text-acid">Research agenda</p>
            <h3
              id="research-agenda-heading"
              className="mt-3 font-serif text-[clamp(1.6rem,2.2vw,2rem)] leading-[1.12] tracking-[-0.01em] text-paper"
            >
              What future studies should investigate
            </h3>
            <p className="mt-4 font-sans text-[13px] leading-[1.7] text-paper/70">
              The preprint proposes quantitative, comparative studies across three distinct workflows:
            </p>

            <ol className="mt-5 space-y-3">
              {WORKFLOWS.map((workflow, index) => (
                <li
                  key={workflow}
                  className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 ${
                    index === 2
                      ? "border-acid/35 bg-forest-soft/70"
                      : "border-paper/12 bg-forest-deep/30"
                  }`}
                >
                  <span className="mt-0.5 shrink-0 font-mono text-[10px] tracking-[0.14em] text-acid/80">
                    {WORKFLOW_LETTERS[index]}
                  </span>
                  <span className="font-serif text-[1.05rem] leading-snug text-paper/90">{workflow}</span>
                </li>
              ))}
            </ol>

            <div className="mt-5 border-t border-paper/12 pt-4">
              <p className="eyebrow text-[9.5px] text-paper/45">Outcome measures</p>
              <p className="mt-2 font-serif text-[1.02rem] leading-[1.55] text-paper/90">
                Objective task accuracy, error-detection rates, and biological skill retention.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* Coda · Concluding perspective                                       */
/* ------------------------------------------------------------------ */

export function CodaSection() {
  return (
    <section
      id="coda"
      aria-labelledby="coda-heading"
      className="relative isolate overflow-hidden border-t border-paper/10 bg-forest text-paper"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 -left-40 h-[38rem] w-[38rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(214,242,107,0.16),transparent_66%)]" />
        <div className="absolute -top-32 -right-32 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(43,122,116,0.35),transparent_68%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <p className="eyebrow flex items-center gap-3 text-acid">
          <span aria-hidden="true" className="h-px w-8 bg-acid/50" />
          Concluding perspective
        </p>
        <h2 id="coda-heading" className="sr-only">
          Concluding perspective
        </h2>
        <blockquote className="mt-7 max-w-[56rem]">
          <p className="font-serif text-[clamp(1.6rem,3.15vw,2.7rem)] font-light leading-[1.27] tracking-[-0.015em] text-paper">
            “{QUOTE.text}”
          </p>
          <footer className="mt-8 font-sans text-[12.5px] tracking-[0.02em] text-paper/60">
            — {QUOTE.attribution}
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
