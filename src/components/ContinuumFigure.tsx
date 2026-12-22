import { useState } from "react";
import { CONTINUUM_NODES, type ContinuumKey } from "@/data/content";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { PauseIcon, PlayIcon } from "./Icons";
import { SectionIntro, SectionShell } from "./ui";

/* ------------------------------------------------------------------ */
/* Connectors: static rails with opt-in pulses                         */
/* ------------------------------------------------------------------ */

function HorizontalConnector({ animate }: { animate: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="relative hidden h-[76px] w-[128px] shrink-0 self-center xl:block"
    >
      <svg viewBox="0 0 128 76" fill="none" className="absolute inset-0 h-full w-full">
        <path d="M0 28H123" stroke="#D6F26B" strokeOpacity="0.38" strokeWidth="1.2" />
        <path
          d="M122 23l6 5-6 5"
          stroke="#D6F26B"
          strokeOpacity="0.7"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M128 48H5" stroke="#D6F26B" strokeOpacity="0.38" strokeWidth="1.2" />
        <path
          d="M6 43l-6 5 6 5"
          stroke="#D6F26B"
          strokeOpacity="0.7"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {animate ? (
        <>
          <span className="connector-pulse connector-pulse--h-right" />
          <span className="connector-pulse connector-pulse--h-left" />
        </>
      ) : null}
    </div>
  );
}

function VerticalConnector({ animate }: { animate: boolean }) {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[88px] w-16 shrink-0">
      <svg viewBox="0 0 64 88" fill="none" className="absolute inset-0 h-full w-full">
        <path d="M24 0V82" stroke="#D6F26B" strokeOpacity="0.38" strokeWidth="1.2" />
        <path
          d="M19 82l5 6 5-6"
          stroke="#D6F26B"
          strokeOpacity="0.7"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M40 88V6" stroke="#D6F26B" strokeOpacity="0.38" strokeWidth="1.2" />
        <path
          d="M35 6l5-6 5 6"
          stroke="#D6F26B"
          strokeOpacity="0.7"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {animate ? (
        <>
          <span className="connector-pulse connector-pulse--v-down" />
          <span className="connector-pulse connector-pulse--v-up" />
        </>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Selectable schema nodes                                             */
/* ------------------------------------------------------------------ */

type DiagramNodeProps = {
  nodeKey: ContinuumKey;
  selected: boolean;
  onSelect: (key: ContinuumKey) => void;
};

function DiagramNode({ nodeKey, selected, onSelect }: DiagramNodeProps) {
  const node = CONTINUUM_NODES[nodeKey];
  const isCoupling = nodeKey === "coupling";
  const labelTone = isCoupling ? "text-acid/85" : nodeKey === "bio" ? "text-bio" : "text-silicon";

  const surface = isCoupling
    ? "bg-forest-soft text-paper"
    : "bg-cream text-ink";
  const borderTone = selected
    ? "border-acid"
    : isCoupling
      ? "border-acid/35 hover:border-acid/60"
      : "border-transparent hover:border-acid/30";
  const motion = isCoupling || selected ? "" : "hover:-translate-y-0.5";

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(nodeKey)}
      className={`group relative flex w-full flex-col rounded-2xl border p-5 text-left transition-[border-color,box-shadow,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acid sm:p-6 ${surface} ${borderTone} ${motion} ${
        selected ? "ring-1 ring-acid/80 ring-offset-2 ring-offset-forest" : ""
      }`}
    >
      <span className={`flex items-center justify-between gap-3 font-mono text-[10px] uppercase leading-none tracking-[0.2em] ${labelTone}`}>
        <span>
          {node.step} / {node.kind}
        </span>
        <span
          aria-hidden="true"
          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] leading-none transition-colors ${
            selected
              ? "border-acid bg-acid text-forest"
              : isCoupling
                ? "border-paper/25 text-paper/55"
                : "border-ink/20 text-ink/45"
          }`}
        >
          {selected ? "●" : "+"}
        </span>
      </span>

      <span className="mt-4 block font-serif text-[clamp(1.4rem,2vw,1.75rem)] leading-[1.1] tracking-[-0.01em]">
        {node.title}
      </span>

      <span
        className={`mt-4 block space-y-1.5 border-t pt-4 font-sans text-[12.5px] leading-[1.55] ${
          isCoupling ? "border-paper/12 text-paper/80" : "border-ink/10 text-ink/75"
        }`}
      >
        {node.descriptors.map((descriptor) => (
          <span key={descriptor} className="block">
            {descriptor}
          </span>
        ))}
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* 05 · The Bio-Silicon Continuum (Figure 1, interactive)              */
/* ------------------------------------------------------------------ */

export function ContinuumSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selected, setSelected] = useState<ContinuumKey>("coupling");
  const [motionChoice, setMotionChoice] = useState<boolean | null>(null);

  // Reduced-motion users start with the exchange paused; pressing the button is
  // an explicit opt-in to the illustrative pulse animation.
  const animate = motionChoice ?? !prefersReducedMotion;
  const node = CONTINUUM_NODES[selected];

  return (
    <SectionShell id="schema" bg="paper">
      <SectionIntro
        index="05"
        kicker="Figure 1 · The Continuum Schema"
        title={
          <>
            The <em className="italic text-bio">Bio-Silicon Continuum</em>
          </>
        }
        lead="Figure 1 renders the framework’s central topology: carbon and silicon substrates joined by a synaptic coupling that carries iterative feedback. Select a node to read its descriptors from the preprint."
      />

      <figure>
        <div className="rounded-[2rem] border border-paper/10 bg-forest p-5 text-paper shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)] sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-acid">Interactive schematic · Figure 1</p>
              <p className="mt-2 max-w-[42ch] font-serif text-[1.05rem] leading-snug text-paper/80">
                Select a node to read its descriptors from the preprint.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMotionChoice(!animate)}
              className="inline-flex items-center gap-2 rounded-full border border-paper/25 bg-paper/5 px-4 py-2 font-sans text-[12px] font-medium leading-none text-paper transition-colors hover:border-acid hover:text-acid"
            >
              {animate ? <PauseIcon className="h-3 w-3" /> : <PlayIcon className="h-3 w-3" />}
              {animate ? "Pause exchange" : "Trace exchange"}
            </button>
          </div>

          {/* Wide screens: carbon ↔ synaptic coupling ↔ silicon */}
          <div className="mt-9 hidden xl:grid xl:grid-cols-[minmax(0,1fr)_128px_minmax(0,0.9fr)_128px_minmax(0,1fr)] xl:items-stretch">
            <DiagramNode nodeKey="bio" selected={selected === "bio"} onSelect={setSelected} />
            <HorizontalConnector animate={animate} />
            <DiagramNode nodeKey="coupling" selected={selected === "coupling"} onSelect={setSelected} />
            <HorizontalConnector animate={animate} />
            <DiagramNode nodeKey="silicon" selected={selected === "silicon"} onSelect={setSelected} />
          </div>

          {/* Tablet and mobile: the same topology, stacked */}
          <div className="mx-auto mt-9 flex w-full max-w-[34rem] flex-col items-stretch xl:hidden">
            <DiagramNode nodeKey="bio" selected={selected === "bio"} onSelect={setSelected} />
            <VerticalConnector animate={animate} />
            <DiagramNode nodeKey="coupling" selected={selected === "coupling"} onSelect={setSelected} />
            <VerticalConnector animate={animate} />
            <DiagramNode nodeKey="silicon" selected={selected === "silicon"} onSelect={setSelected} />
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-paper/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-sans text-[11.5px] leading-[1.65] text-paper/55">
              Descriptors drawn from Figure 1 and Table 1 of the preprint.
            </p>
            <p className="font-sans text-[11.5px] leading-[1.65] text-paper/45">
              Motion is illustrative; the topology follows the source.
            </p>
          </div>
        </div>

        <figcaption className="mt-4 max-w-[88ch] font-sans text-[12.5px] leading-[1.7] text-muted">
          <span className="font-medium text-ink/80">Figure 1.</span> The Bio-Silicon Continuum schema. Coupled
          interaction between human biological cognition and machine inference modules.
        </figcaption>
      </figure>

      {/* Component note: descriptors for the selected node */}
      <div
        id="continuum-detail"
        aria-live="polite"
        className="mt-8 grid gap-7 rounded-2xl border border-ink/10 bg-cream p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
      >
        <div className="lg:col-span-4">
          <p className="eyebrow text-bio">Selected component · {node.step}</p>
          <h3 className="mt-3 font-serif text-[clamp(1.75rem,2.6vw,2.3rem)] leading-[1.08] tracking-[-0.015em] text-ink">
            {node.kind}
          </h3>
          <p className="mt-2 font-serif text-[1.08rem] italic leading-snug text-muted">{node.title}</p>
          <p className="mt-4 max-w-[44ch] font-serif text-[1.02rem] leading-[1.68] text-ink/80">{node.summary}</p>
        </div>

        <div className="lg:col-span-8">
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {node.facts.map((fact) => (
              <div key={fact.term} className="border-t border-ink/10 pt-3">
                <dt className="eyebrow text-[9.5px] text-muted">{fact.term}</dt>
                <dd className="mt-1.5 font-serif text-[1.02rem] leading-[1.55] text-ink/90">{fact.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 font-sans text-[11.5px] leading-[1.65] text-muted">Source: {node.sourceNote}</p>
        </div>
      </div>
    </SectionShell>
  );
}
