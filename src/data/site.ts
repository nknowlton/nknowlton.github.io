import { publications } from "./publications";

export const locales = ["en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const pageSlugs = ["about", "research", "students", "teaching", "publications", "join"] as const;
export type PageSlug = (typeof pageSlugs)[number];

export const isPageSlug = (value: string): value is PageSlug => pageSlugs.includes(value as PageSlug);

export const siteMeta = {
  name: "Knowlton Lab",
  site: "https://knowlton.co.nz",
  emails: ["nknowlton@massey.ac.nz", "n.knowlton@auckland.ac.nz"],
  description: "Statistical methods for clinical decisions.",
  institutions: ["Massey University", "University of Auckland"],
  wyldBloom: "https://wyldbloom.ai",
  socialLinks: [
    { label: "Massey University", href: "https://www.massey.ac.nz/massey/expertise/profile.cfm?stref=284822" },
    { label: "University of Auckland", href: "https://profiles.auckland.ac.nz/n-knowlton" },
    { label: "Google Scholar", href: "https://scholar.google.com/citations?hl=en&user=Bb32KDoAAAAJ" },
    { label: "ORCID", href: "https://orcid.org/0000-0002-7022-3352" },
    { label: "GitHub", href: "https://github.com/nknowlton" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nsknowlton/" }
  ]
} as const;

export const navigationLabels: Record<PageSlug, string> = {
  about: "About",
  research: "Research",
  students: "People",
  teaching: "Teaching",
  publications: "Publications",
  join: "Join"
};

const meta = {
  home: ["Knowlton Lab | Dr Nicholas (Nick) Knowlton", "Knowlton Lab, led by Dr Nicholas Knowlton at Massey University and the University of Auckland, develops biostatistics and AI for breast cancer and IVF."],
  about: ["About", "The approach, affiliations, and values behind the Knowlton Lab."],
  research: ["Research", "Research in breast cancer, reproductive medicine, agricultural AI and clinical model validation."],
  students: ["People", "Students working across biomedical research, statistical methods, applied AI, and translational science at Massey and Auckland."],
  teaching: ["Teaching", "Practical statistical reasoning for the data students actually encounter."],
  publications: ["Publications", "Recent scholarly outputs."],
  join: ["Join the lab", "Work on statistical methods that can survive contact with real data."]
} as const;

export const pageMeta = Object.fromEntries(
  Object.entries(meta).map(([key, [title, description]]) => [key, {
    en: { title, description, eyebrow: key === "home" ? "Translational statistical science" : title }
  }])
) as Record<"home" | PageSlug, Record<Locale, { title: string; description: string; eyebrow: string }>>;

export const homeContent = {
  kicker: "Massey University & University of Auckland",
  titleBefore: "Statistical methods for",
  titleAccent: "clinical decisions.",
  lead: "Which women benefit from additional breast imaging? Which embryo should be transferred first?",
  methods: "We develop and validate statistical and machine learning methods to address these questions, combining clinical epidemiology, medical imaging and computer vision.",
  byline: [
    "Senior Lecturer in Statistics",
    "Massey University",
    "Translational science · Machine learning",
    "Co-inventor, Vectra DA · 1M+ tests"
  ],
  stats: [
    { value: "3", label: "granted patents (2 US, 1 Canada)", href: "https://patents.google.com/patent/US9200324B2/en" },
    { value: "1M+", label: "Vectra DA rheumatoid arthritis tests run", href: "https://www.businesswire.com/news/home/20210503005375/en/Labcorp-to-Acquire-Myriad-Autoimmunes-Vectra-Testing-Business-From-Myriad-Genetics" },
    { value: "~50%", label: "of NZ breast cancer KPIs shaped by 30,000 Voices", href: "https://doi.org/10.17608/k6.auckland.19679019" }
  ],
  wyldBloom: {
    eyebrow: "Research into practice · WyldBloom",
    title: "Making embryo development measurable.",
    body: "AI, imaging, and clinical decision support turn embryo development into structured, traceable observations — supporting judgement rather than replacing it.",
    videoLabel: "Annotated embryo review showing AI-derived morphology measurements and developmental observations",
    href: siteMeta.wyldBloom
  },
  selectedPeople: [
    { name: "Hooman Misaghi", role: "PhD · Auckland", question: "Artificial Intelligence Enabled IVF" },
    { name: "Reihaneh Hosseini", role: "PhD · Massey", question: "AI-driven breast cancer screening equity for Aotearoa" },
    { name: "Yuqi Duan", role: "PhD · Auckland", question: "Epidemiology of early-onset cancers with a focus on breast cancer" },
    { name: "Yuting Yang", role: "PhD · Auckland", question: "Histological and molecular subtypes of breast cancer in NZ women" }
  ],
  featuredPublications: publications.slice(0, 4)
} as const;
