import { ContinuumSection } from "@/components/ContinuumFigure";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { CodaSection, CorpusCallosumSection, ScopeSection } from "@/components/LaterSections";
import { AbstractBand, FoundationsSection, IntroSection } from "@/components/OpeningSections";
import { Footer, ReferencesSection } from "@/components/ReferencesFooter";
import { TaxonomySection, TenetsSection } from "@/components/TenetsTaxonomy";

export default function App() {
  return (
    <div className="min-h-screen bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-acid focus:px-4 focus:py-2 focus:font-sans focus:text-[13px] focus:font-semibold focus:text-forest"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main" tabIndex={-1}>
        <Hero />
        <AbstractBand />
        <IntroSection />
        <FoundationsSection />
        <TenetsSection />
        <TaxonomySection />
        <ContinuumSection />
        <CorpusCallosumSection />
        <ScopeSection />
        <CodaSection />
        <ReferencesSection />
      </main>

      <Footer />
    </div>
  );
}
