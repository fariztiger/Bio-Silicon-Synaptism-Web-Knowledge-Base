import { useEffect, useState } from "react";
import { ACTIVE_SECTION_IDS, DOI_URL, NAV_GROUPS, SECTION_LINKS, SITE } from "@/data/content";
import { useActiveSection, useScrollProgress } from "@/lib/hooks";
import { ArrowUpRight, CloseIcon, MenuIcon, SiteMark } from "./Icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const activeSection = useActiveSection(ACTIVE_SECTION_IDS);
  const progress = useScrollProgress();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header
      data-site-header
      className="sticky top-0 z-50 bg-forest text-paper shadow-[0_1px_0_0_rgba(250,247,239,0.08)]"
    >
      {/* Metadata strip: the canonical web token stays visible at every width. */}
      <div className="border-b border-paper/10 bg-forest-soft/50">
        <div className="mx-auto flex h-9 w-full max-w-[1320px] items-center justify-center gap-3 px-4 sm:justify-between sm:px-8 lg:px-12">
          <p className="eyebrow hidden text-paper/55 sm:block">Open preprint · Zenodo Open Science</p>
          <span
            aria-label={`Canonical web token: ${SITE.token}`}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-acid/30 bg-acid/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.05em] text-acid sm:text-[11px]"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-acid" />
            {SITE.token}
          </span>
        </div>
      </div>

      <div className="relative border-b border-paper/10">
        <div className="mx-auto flex h-[60px] w-full max-w-[1320px] items-center justify-between gap-6 px-4 sm:px-8 lg:h-[64px] lg:px-12">
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-3"
            aria-label="Bio-Silicon Synaptism — back to top"
          >
            <SiteMark className="h-8 w-11 shrink-0 text-acid" />
            <span className="leading-none">
              <span className="block font-serif text-[17px] tracking-[-0.01em] text-paper sm:text-[18px]">
                Bio-Silicon Synaptism
              </span>
              <span className="mt-1.5 hidden font-mono text-[8.5px] uppercase tracking-[0.18em] text-paper/50 sm:block">
                Core Philosophy &amp; Ontology
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_GROUPS.map((group) => {
              const isActive = (group.ids as readonly string[]).includes(activeSection);
              return (
                <a
                  key={group.label}
                  href={`#${group.ids[0]}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1 font-sans text-[13px] font-medium tracking-[0.01em] transition-colors ${
                    isActive ? "text-acid" : "text-paper/70 hover:text-paper"
                  }`}
                >
                  {group.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-px bg-acid transition-all duration-300 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={DOI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full border border-paper/25 px-4 py-2 font-sans text-[12.5px] font-medium text-paper transition-colors hover:border-acid hover:text-acid lg:inline-flex"
            >
              Preprint
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper/25 text-paper transition-colors hover:border-acid hover:text-acid lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden">
          <div
            className="h-full origin-left bg-acid transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        {open ? (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-5.75rem)] overflow-y-auto border-b border-paper/10 bg-forest shadow-[0_30px_60px_-20px_rgba(0,0,0,0.75)] lg:hidden"
          >
            <div className="mx-auto w-full max-w-[1320px] px-4 pb-6 pt-2 sm:px-8">
              <nav aria-label="Mobile primary">
                <ul className="divide-y divide-paper/10">
                  {SECTION_LINKS.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={closeMenu}
                        className="flex items-center justify-between gap-4 py-3 font-serif text-[1.05rem] leading-snug text-paper/85 transition-colors hover:text-acid"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-paper/30" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <a
                href={DOI_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-paper/25 px-4 py-2 font-sans text-[12.5px] font-medium text-paper transition-colors hover:border-acid hover:text-acid"
              >
                Source preprint at Zenodo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
