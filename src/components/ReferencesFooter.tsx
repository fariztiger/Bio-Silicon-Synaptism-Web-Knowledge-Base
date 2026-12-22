import { useEffect, useRef, useState } from "react";
import {
  BIBTEX,
  DOI_URL,
  ORCID_URL,
  REFERENCES,
  SECTION_LINKS,
  SITE,
  type Reference,
} from "@/data/content";
import { CheckIcon, CopyIcon, SiteMark } from "./Icons";
import { DoiLink, SectionIntro, SectionShell } from "./ui";

/* ------------------------------------------------------------------ */
/* 08 · References and archival citation                               */
/* ------------------------------------------------------------------ */

function ReferenceText({ reference }: { reference: Reference }) {
  if (reference.kind === "book") {
    return (
      <>
        {reference.authors} ({reference.year}). <em>{reference.title}</em>. {reference.publisher}.
      </>
    );
  }

  return (
    <>
      {reference.authors} ({reference.year}). {reference.title} <em>{reference.journal}</em>,{" "}
      {reference.volume}, {reference.pages}.
    </>
  );
}

type CopyState = "idle" | "copied" | "error";

function ArchivalPanel() {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const announce = (state: CopyState) => {
    setCopyState(state);
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopyState("idle"), 2400);
  };

  const legacyCopy = () => {
    const area = document.createElement("textarea");
    area.value = BIBTEX;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const succeeded = document.execCommand("copy");
    document.body.removeChild(area);
    if (!succeeded) throw new Error("The browser rejected the copy command.");
  };

  const copyBibtex = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function" && window.isSecureContext) {
        await navigator.clipboard.writeText(BIBTEX);
        announce("copied");
      } else {
        legacyCopy();
        announce("copied");
      }
    } catch {
      try {
        legacyCopy();
        announce("copied");
      } catch {
        announce("error");
      }
    }
  };

  const buttonLabel =
    copyState === "copied" ? "Copied" : copyState === "error" ? "Copy failed" : "Copy BibTeX";

  const statusMessage =
    copyState === "copied"
      ? "BibTeX citation copied to the clipboard."
      : copyState === "error"
        ? "Copy failed. Select the BibTeX record and copy it manually."
        : "";

  return (
    <div className="min-w-0 max-w-full rounded-[1.75rem] bg-forest p-6 text-paper sm:p-8">
      <p className="eyebrow text-acid">Archival citation</p>
      <h3
        id="archival-heading"
        className="mt-3 font-serif text-[1.6rem] leading-tight tracking-[-0.01em] text-paper"
      >
        Cite the preprint
      </h3>

      <p className="mt-4 font-serif text-[1.06rem] leading-[1.68] text-paper/85">
        Suhaimi, F. bin. (2026).{" "}
        <em>Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution</em> [Preprint]. Zenodo.{" "}
        <DoiLink className="text-acid decoration-acid/30 hover:decoration-acid" />
      </p>

      <dl className="mt-6 grid gap-x-6 gap-y-3.5 border-t border-paper/12 pt-5 sm:grid-cols-2">
        <div>
          <dt className="eyebrow text-[9px] text-paper/45">Author</dt>
          <dd className="mt-1.5 break-words font-sans text-[12.5px] leading-[1.65] text-paper/85">
            Faiz bin Suhaimi
          </dd>
        </div>
        <div>
          <dt className="eyebrow text-[9px] text-paper/45">ORCID</dt>
          <dd className="mt-1.5 break-words font-sans text-[12.5px] leading-[1.65] text-paper/85">
            <a
              href={ORCID_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-acid underline decoration-acid/30 underline-offset-4 transition-colors hover:decoration-acid"
            >
              0009-0007-9023-5370
            </a>
          </dd>
        </div>
        <div>
          <dt className="eyebrow text-[9px] text-paper/45">Published</dt>
          <dd className="mt-1.5 font-sans text-[12.5px] leading-[1.65] text-paper/85">December 2026</dd>
        </div>
        <div>
          <dt className="eyebrow text-[9px] text-paper/45">Repository</dt>
          <dd className="mt-1.5 font-sans text-[12.5px] leading-[1.65] text-paper/85">Zenodo Open Science</dd>
        </div>
        <div>
          <dt className="eyebrow text-[9px] text-paper/45">License</dt>
          <dd className="mt-1.5 font-sans text-[12.5px] leading-[1.65] text-paper/85">CC BY 4.0</dd>
        </div>
        <div>
          <dt className="eyebrow text-[9px] text-paper/45">DOI</dt>
          <dd className="mt-1.5 break-all font-sans text-[12.5px] leading-[1.65] text-paper/85">
            <a
              href={DOI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-acid underline decoration-acid/30 underline-offset-4 transition-colors hover:decoration-acid"
            >
              10.5281/zenodo.25536954
            </a>
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="eyebrow text-[9px] text-paper/45">Canonical web token</dt>
          <dd className="mt-1.5 font-mono text-[11.5px] leading-[1.65] tracking-[0.04em] text-acid">
            {SITE.token}
          </dd>
        </div>
      </dl>

      <div className="mt-6 border-t border-paper/12 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow text-paper/50">BibTeX</p>
          <button
            type="button"
            onClick={copyBibtex}
            className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-3.5 py-1.5 font-sans text-[12px] font-medium leading-none text-paper transition-colors hover:border-acid hover:text-acid"
          >
            {copyState === "copied" ? (
              <CheckIcon className="h-3.5 w-3.5" />
            ) : (
              <CopyIcon className="h-3.5 w-3.5" />
            )}
            {buttonLabel}
          </button>
        </div>
        <pre
          role="group"
          aria-label="BibTeX citation for the preprint"
          tabIndex={0}
          className="mt-3 w-full max-w-full overflow-x-auto rounded-xl border border-paper/10 bg-forest-deep p-4 font-mono text-[11px] leading-[1.7] text-paper/75 [scrollbar-width:thin]"
        >{BIBTEX}</pre>
        <p role="status" aria-live="polite" className="sr-only">
          {statusMessage}
        </p>
      </div>
    </div>
  );
}

export function ReferencesSection() {
  return (
    <SectionShell id="references" bg="paper">
      <SectionIntro
        index="08"
        kicker="References & archival citation"
        title={
          <>
            References and <em className="italic text-bio">archival record</em>
          </>
        }
        lead="The preprint’s reference list is reproduced below, followed by the Zenodo archival citation and a BibTeX record for the framework."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-7">
          <h3 className="eyebrow text-muted">Works cited in the preprint</h3>
          <ol className="mt-3">
            {REFERENCES.map((reference, index) => (
              <li
                key={`${reference.authors}-${reference.year}-${reference.title}`}
                className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 border-t border-ink/10 py-4 font-serif text-[0.98rem] leading-[1.68] text-ink/85 first:border-t-0 first:pt-0"
              >
                <span aria-hidden="true" className="font-mono text-[10.5px] leading-[2.15] text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>
                  <ReferenceText reference={reference} />
                </p>
              </li>
            ))}
          </ol>
        </div>

        <aside className="min-w-0 lg:col-span-5" aria-labelledby="archival-heading">
          <ArchivalPanel />
        </aside>
      </div>
    </SectionShell>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-forest-deep text-paper">
      <div className="mx-auto w-full max-w-[1320px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3" aria-label="Bio-Silicon Synaptism — back to top">
              <SiteMark className="h-8 w-11 shrink-0 text-acid" />
              <span className="font-serif text-[1.3rem] leading-none tracking-[-0.01em] text-paper">
                Bio-Silicon Synaptism
              </span>
            </a>
            <p className="mt-5 max-w-[46ch] font-serif text-[1.03rem] leading-[1.7] text-paper/70">
              Core philosophy and ontological framework for human–AI co-evolution, extending neuroplastic
              principles to synthetic cognitive systems.
            </p>
            <p className="mt-5 max-w-[54ch] font-sans text-[12.5px] leading-[1.7] text-paper/55">
              Source preprint: Suhaimi, F. bin (2026).{" "}
              <em className="font-serif text-paper/75">
                Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution.
              </em>{" "}
              Zenodo.{" "}
              <DoiLink className="text-acid decoration-acid/30 hover:decoration-acid" />
            </p>
          </div>

          <nav aria-label="Portal sections" className="lg:col-span-3">
            <h2 className="eyebrow text-acid/80">Portal sections</h2>
            <ul className="mt-4 space-y-2.5 font-sans text-[13px] leading-snug text-paper/70">
              {SECTION_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="transition-colors hover:text-acid">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="eyebrow text-acid/80">Archival record</h2>
            <dl className="mt-4 space-y-3.5 font-sans text-[12.5px] leading-[1.65]">
              <div>
                <dt className="text-paper/45">Author</dt>
                <dd className="mt-0.5 text-paper/85">
                  Faiz bin Suhaimi (ORCID:{" "}
                  <a
                    href={ORCID_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-paper/25 underline-offset-4 transition-colors hover:text-acid"
                  >
                    0009-0007-9023-5370
                  </a>
                  )
                </dd>
              </div>
              <div>
                <dt className="text-paper/45">DOI</dt>
                <dd className="mt-0.5">
                  <a
                    href={DOI_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-paper/85 underline decoration-paper/25 underline-offset-4 transition-colors hover:text-acid"
                  >
                    10.5281/zenodo.25536954
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-paper/45">Record</dt>
                <dd className="mt-0.5 text-paper/85">Preprint · December 2026 · Zenodo Open Science</dd>
              </div>
              <div>
                <dt className="text-paper/45">License</dt>
                <dd className="mt-0.5 text-paper/85">CC BY 4.0</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-paper/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[62ch] font-sans text-[12px] leading-[1.7] text-paper/50">
            Portal note: this page is a structured academic summary prepared from the preprint. Cite the
            DOI-linked archival record as the source of record.
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-2 font-sans text-[12px] leading-relaxed text-paper/60">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/45">
              Canonical web token:
            </span>
            <span className="whitespace-nowrap rounded-full border border-acid/30 bg-acid/10 px-2.5 py-1 font-mono text-[11px] tracking-[0.05em] text-acid">
              {SITE.token}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
