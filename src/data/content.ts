/**
 * Single source of truth for the portal's structured content.
 * All substantive claims, labels and citations are drawn from:
 * Faiz bin Suhaimi (2026), "Bio-Silicon Synaptism: An Ontological Framework for
 * Human-AI Co-Evolution", Zenodo, https://doi.org/10.5281/zenodo.25536954.
 */

export const SITE = {
  name: "Bio-Silicon Synaptism",
  focus: "Core Philosophy & Ontological Framework",
  paperTitle: "Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution",
  paperSubtitle: "A Conceptual Perspective on Extending Neuroplastic Principles to Synthetic Cognitive Systems",
  author: "Faiz bin Suhaimi",
  authorLine: "Faiz bin Suhaimi (ORCID: 0009-0007-9023-5370)",
  orcid: "0009-0007-9023-5370",
  affiliation: "Independent Cognitive Cybernetics Researcher",
  doi: "10.5281/zenodo.25536954",
  token: "REF: 26270x2048rsa1988-H",
  date: "December 2026",
  repository: "Zenodo Open Science",
  license: "CC BY 4.0",
  sourceUrl: "https://zenodo.org/records/25536954",
} as const;

export const DOI_URL = "https://doi.org/10.5281/zenodo.25536954";
export const ORCID_URL = "https://orcid.org/0009-0007-9023-5370";

export const ABSTRACT =
  "Contemporary philosophical discourse on artificial intelligence frequently vacillates between instrumentalist reductionism (AI as an inert calculation tool) and replacement paradigms. This perspective paper proposes Bio-Silicon Synaptism, a conceptual cybernetic framework unifying biological cognition (carbon) and artificial neural computation (silicon) into an iteratively coupled information-processing system. Extending historical cybernetic lineages (Wiener, 1948; Licklider, 1960) alongside foundational neurophysiological postulates—specifically Donald Hebb’s 1949 co-activation hypothesis, modern Spike-Timing-Dependent Plasticity (STDP), and homeostatic synaptic regulation—this paper formulates five theoretical tenets: Hybrid Co-Activation, Spike-Timing Alignment, Bidirectional In-Context Dynamics, Boundary Maintenance via Selective Automation, and Emergent Collaborative Assemblies. Grounded by an operational metaphor termed the Synthetic Corpus Callosum, the model conceptualizes human intent and machine inference as complementary cognitive modules bridged via low-latency interaction loops. Finally, we address empirical constraints identified in human-AI collaboration literature and define future directions for experimental testing.";

export const KEYWORDS = [
  "Bio-Silicon Synaptism",
  "Human-AI Symbiosis",
  "Hebbian Learning",
  "Spike-Timing-Dependent Plasticity",
  "Cognitive Cybernetics",
  "Extended Mind",
] as const;

export const TENETS = [
  {
    id: "tenet-1",
    numeral: "I",
    navLabel: "Hybrid Co-Activation",
    title: "The Law of Hybrid Co-Activation",
    analogy: "Hebbian co-activation",
    source: "Shatz, 1992",
  },
  {
    id: "tenet-2",
    numeral: "II",
    navLabel: "Spike-Timing Alignment",
    title: "Spike-Timing Alignment and Context Framing",
    analogy: "STDP’s temporal sequence",
    source: "Bi & Poo, 1998",
  },
  {
    id: "tenet-3",
    numeral: "III",
    navLabel: "Bidirectional In-Context Dynamics",
    title: "Bidirectional In-Context Dynamics",
    analogy: "Parameter invariance",
    source: "Clark & Chalmers, 1998",
  },
  {
    id: "tenet-4",
    numeral: "IV",
    navLabel: "Boundary Maintenance",
    title: "Boundary Maintenance via Selective Automation",
    analogy: "Homeostatic stability and network pruning",
    source: "Turrigiano et al., 1998",
  },
  {
    id: "tenet-5",
    numeral: "V",
    navLabel: "Emergent Collaborative Assemblies",
    title: "Emergent Collaborative Assemblies Under Conditioned Constraints",
    analogy: "Hebbian cell assemblies",
    source: "Vaccaro et al., 2024",
  },
] as const;

export const NAV_GROUPS = [
  { label: "Introduction", ids: ["introduction", "foundations"] },
  { label: "Tenets", ids: ["tenets", "taxonomy"] },
  { label: "Schema", ids: ["schema", "corpus-callosum"] },
  { label: "Scope", ids: ["scope", "coda"] },
  { label: "References", ids: ["references"] },
] as const;

/** Page-order section ids used by the scroll-spy. */
export const ACTIVE_SECTION_IDS: readonly string[] = NAV_GROUPS.flatMap((group) => [...group.ids]);

export const SECTION_LINKS = [
  { id: "introduction", label: "Introduction" },
  { id: "foundations", label: "Historical foundations" },
  { id: "tenets", label: "The five tenets" },
  { id: "taxonomy", label: "Substrate taxonomy" },
  { id: "schema", label: "The Continuum schema" },
  { id: "corpus-callosum", label: "The Synthetic Corpus Callosum" },
  { id: "scope", label: "Scope and limitations" },
  { id: "references", label: "References and citation" },
] as const;

export const TAXONOMY_ROWS = [
  {
    attribute: "Physical substrate",
    carbon: "Lipid membranes, ionic channels, chemical synapses",
    silicon: "Silicon FinFET/GAAFET electronic logic gates",
    coupled: "Coupled bi-directional human–machine loop",
  },
  {
    attribute: "Power profile",
    carbon: "~20 Watts (metabolic glucose supply)",
    silicon: "~300–1,200+ Watts per discrete accelerator module",
    coupled: "Asymmetric coupling (low-power steering / scaled matrix compute)",
  },
  {
    attribute: "Transmission dynamics",
    carbon: "Conduction: 0.5–120 m/s; synaptic delay: ~1–5 ms",
    silicon: "Signal velocity: fraction of c across electronic interconnects",
    coupled: "Synchronized exchange (biological cognitive pacing governing session)",
  },
  {
    attribute: "Vulnerability profile",
    carbon: "Attention fatigue, working-memory bottlenecks",
    silicon: "Stochastic hallucinations, context compression limits",
    coupled: "Coordination friction, domain skill atrophy",
  },
  {
    attribute: "Operational adaptation",
    carbon: "Structural plasticity (LTP/LTD), neurogenesis",
    silicon: "Inference KV-cache dynamic updates (weights fixed: Δθ = 0)",
    coupled: "In-context scaffolding: task mental models ↔ prompt context",
  },
  {
    attribute: "Primary role",
    carbon: "Normative framing, goal setting, validation",
    silicon: "High-dimensional syntactic extraction & search",
    coupled: "Distributed functional cognitive system",
  },
] as const;

export type ContinuumKey = "bio" | "coupling" | "silicon";

export type ContinuumFact = {
  term: string;
  detail: string;
};

export type ContinuumNode = {
  key: ContinuumKey;
  step: string;
  kind: string;
  title: string;
  descriptors: readonly string[];
  summary: string;
  facts: readonly ContinuumFact[];
  sourceNote: string;
};

export const CONTINUUM_ORDER: readonly ContinuumKey[] = ["bio", "coupling", "silicon"];

export const CONTINUUM_NODES: Record<ContinuumKey, ContinuumNode> = {
  bio: {
    key: "bio",
    step: "01",
    kind: "Carbon substrate",
    title: "Biological neurobiology",
    descriptors: ["Intent / Context / Problem Framing", "~20 W metabolic budget"],
    summary:
      "The carbon node is biological neurobiology: it contributes intent, context, and problem framing, within a ~20 W metabolic budget.",
    facts: [
      { term: "Primary role (Table 1)", detail: "Normative framing, goal setting, validation" },
      { term: "Power profile", detail: "~20 Watts (metabolic glucose supply)" },
      { term: "Operational adaptation", detail: "Structural plasticity (LTP/LTD), neurogenesis" },
      { term: "Vulnerability profile", detail: "Attention fatigue, working-memory bottlenecks" },
    ],
    sourceNote: "Figure 1 (carbon node) and Table 1, carbon modality.",
  },
  coupling: {
    key: "coupling",
    step: "02",
    kind: "Synaptic coupling",
    title: "Iterative feedback channels",
    descriptors: ["Cybernetic in-context loop", "Coupled bi-directional human–machine loop"],
    summary:
      "The coupling node is the iterative feedback channel between the two substrates: a cybernetic in-context loop.",
    facts: [
      { term: "Primary role (Table 1)", detail: "Distributed functional cognitive system" },
      {
        term: "Transmission dynamics",
        detail: "Synchronized exchange (biological cognitive pacing governing session)",
      },
      {
        term: "Operational adaptation",
        detail: "In-context scaffolding: task mental models ↔ prompt context",
      },
      { term: "Vulnerability profile", detail: "Coordination friction, domain skill atrophy" },
    ],
    sourceNote: "Figure 1 (synaptic coupling) and Table 1, Bio-Silicon Synaptism (coupled system).",
  },
  silicon: {
    key: "silicon",
    step: "03",
    kind: "Silicon substrate",
    title: "Semiconductor neural mesh",
    descriptors: ["Vector compute / syntactic search", "Fixed computational weights"],
    summary:
      "The silicon node is a semiconductor neural mesh dedicated to vector compute and syntactic search, with fixed computational weights.",
    facts: [
      { term: "Primary role (Table 1)", detail: "High-dimensional syntactic extraction & search" },
      { term: "Power profile", detail: "~300–1,200+ Watts per discrete accelerator module" },
      {
        term: "Operational adaptation",
        detail: "Inference KV-cache dynamic updates (weights fixed: Δθ = 0)",
      },
      {
        term: "Vulnerability profile",
        detail: "Stochastic hallucinations, context compression limits",
      },
    ],
    sourceNote: "Figure 1 (silicon node) and Table 1, silicon modality.",
  },
};

export type ArticleReference = {
  kind: "article";
  authors: string;
  year: string;
  title: string;
  journal: string;
  volume: string;
  pages: string;
};

export type BookReference = {
  kind: "book";
  authors: string;
  year: string;
  title: string;
  publisher: string;
};

export type Reference = ArticleReference | BookReference;

/** Reproduced from the preprint's reference list, in the preprint's order. */
export const REFERENCES: readonly Reference[] = [
  {
    kind: "article",
    authors: "Bi, G. Q., & Poo, M. M.",
    year: "1998",
    title:
      "Synaptic modifications in cultured hippocampal neurons: dependence on spike timing, synaptic strength, and postsynaptic cell type.",
    journal: "Journal of Neuroscience",
    volume: "18(24)",
    pages: "10464–10472",
  },
  {
    kind: "article",
    authors: "Chechik, G., Meilijson, I., & Ruppin, E.",
    year: "1998",
    title: "Synaptic pruning in development: a computational account.",
    journal: "Neural Computation",
    volume: "10(7)",
    pages: "1759–1777",
  },
  {
    kind: "article",
    authors: "Clark, A., & Chalmers, D.",
    year: "1998",
    title: "The extended mind.",
    journal: "Analysis",
    volume: "58(1)",
    pages: "7–19",
  },
  {
    kind: "article",
    authors: "Gazzaniga, M. S.",
    year: "2000",
    title:
      "Cerebral specialization and interhemispheric communication: Does the corpus callosum enable the human condition?",
    journal: "Brain",
    volume: "123(7)",
    pages: "1293–1326",
  },
  {
    kind: "book",
    authors: "Hebb, D. O.",
    year: "1949",
    title: "The Organization of Behavior: A Neuropsychological Theory",
    publisher: "John Wiley & Sons",
  },
  {
    kind: "article",
    authors: "Huttenlocher, P. R.",
    year: "1979",
    title:
      "Synaptic density in human frontal cortex—developmental changes and effects of aging.",
    journal: "Brain Research",
    volume: "163(2)",
    pages: "195–205",
  },
  {
    kind: "article",
    authors: "Licklider, J. C. R.",
    year: "1960",
    title: "Man-computer symbiosis.",
    journal: "IRE Transactions on Human Factors in Electronics",
    volume: "(1)",
    pages: "4–11",
  },
  {
    kind: "article",
    authors: "Markram, H., Lübke, J., Frotscher, M., & Sakmann, B.",
    year: "1997",
    title: "Regulation of synaptic efficacy by coincidence of postsynaptic APs and EPSPs.",
    journal: "Science",
    volume: "275(5297)",
    pages: "213–215",
  },
  {
    kind: "article",
    authors: "Shatz, C. J.",
    year: "1992",
    title: "The developing brain.",
    journal: "Scientific American",
    volume: "267(3)",
    pages: "60–67",
  },
  {
    kind: "article",
    authors: "Sperry, R. W.",
    year: "1968",
    title: "Hemisphere deconnection and unity in conscious awareness.",
    journal: "American Psychologist",
    volume: "23(10)",
    pages: "723–733",
  },
  {
    kind: "article",
    authors: "Turrigiano, G. G., Leslie, K. R., Desai, N. S., Rutherford, L. C., & Nelson, S. B.",
    year: "1998",
    title: "Activity-dependent scaling of quantal amplitude in neocortical neurons.",
    journal: "Nature",
    volume: "391(6670)",
    pages: "892–896",
  },
  {
    kind: "article",
    authors: "Vaccaro, M., Blotnicky-Gallant, P., Hong, S. R., & Malone, T. W.",
    year: "2024",
    title:
      "When combinations of humans and AI are more capable than either alone: A meta-analysis.",
    journal: "Nature Human Behaviour",
    volume: "8",
    pages: "2140–2151",
  },
  {
    kind: "book",
    authors: "Wiener, N.",
    year: "1948",
    title: "Cybernetics: Or Control and Communication in the Animal and the Machine",
    publisher: "MIT Press",
  },
];

export const BIBTEX = `@misc{suhaimi2026biosilicon,
  title        = {Bio-Silicon Synaptism: An Ontological Framework for Human-AI Co-Evolution},
  author       = {Suhaimi, Faiz bin},
  year         = {2026},
  month        = {December},
  doi          = {10.5281/zenodo.25536954},
  howpublished = {Zenodo Open Science Repository},
  note         = {Canonical web token: REF: 26270x2048rsa1988-H},
  orcid        = {0009-0007-9023-5370},
  url          = {https://doi.org/10.5281/zenodo.25536954}
}`;

export const QUOTE = {
  text: "We stand at an evolving interface linking biological reasoning with computational matrix synthesis. Neither cognitive modality attains its full systemic utility in isolation. When human intentionality and automated compute interact in disciplined, reciprocal alignment, they establish a collaborative cybernetic system—shifting technical inquiry from isolated processing into coupled discovery.",
  attribution: "Bio-Silicon Synaptism (Suhaimi, 2026)",
} as const;
