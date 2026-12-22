import type { ReactNode } from "react";
import { DOI_URL } from "@/data/content";

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Permanent DOI link. Soft break opportunities after the slashes keep the URL
 * readable when it wraps, and the anchor's accessible name stays the full URL.
 */
export function DoiLink({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a
      href={DOI_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cx("break-words underline underline-offset-4 transition-colors", className)}
    >
      {children ?? (
        <>
          https://<wbr />
          doi.org/<wbr />
          10.5281/zenodo.25536954
        </>
      )}
    </a>
  );
}

type SectionBg = "paper" | "cream" | "deep";

const BG_CLASSES: Record<SectionBg, string> = {
  paper: "bg-paper",
  cream: "bg-cream",
  deep: "bg-paper-deep",
};

type SectionShellProps = {
  id: string;
  bg?: SectionBg;
  children: ReactNode;
  className?: string;
};

/** Standard numbered section: full-bleed background, centred editorial measure. */
export function SectionShell({ id, bg = "paper", children, className }: SectionShellProps) {
  return (
    <section id={id} className={cx("relative border-t border-ink/10", BG_CLASSES[bg], className)}>
      <div className="mx-auto w-full max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        {children}
      </div>
    </section>
  );
}

type SectionIntroProps = {
  index: string;
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
};

export function SectionIntro({ index, kicker, title, lead, className }: SectionIntroProps) {
  return (
    <header className={cx("mb-10 max-w-5xl sm:mb-12 lg:mb-14", className)}>
      <div className="eyebrow flex items-center gap-3 text-muted">
        <span className="text-bio">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-ink/20" />
        <span>{kicker}</span>
      </div>
      <h2 className="mt-5 font-serif text-[clamp(2.15rem,4.4vw,3.6rem)] font-normal leading-[1.03] tracking-[-0.02em] text-ink">
        {title}
      </h2>
      {lead ? (
        <p className="mt-6 max-w-[64ch] font-serif text-[clamp(1.1rem,1.5vw,1.25rem)] leading-[1.65] text-ink/80">
          {lead}
        </p>
      ) : null}
    </header>
  );
}
