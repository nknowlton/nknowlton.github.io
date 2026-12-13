export const outcomeClass: Record<string, string> = {
  patent: "tag-patent", policy: "tag-policy", product: "tag-product",
  guideline: "tag-guideline", teaching: "tag-teaching", cohort: "tag-teaching",
  validation: "tag-guideline", epidemiology: "tag-guideline",
  ml: "tag-policy", research: "tag-teaching"
};

export const researchStreams = [
  {
    id: "breast-cancer",
    area: "Breast cancer epidemiology and imaging",
    question: "How do breast cancer detection and outcomes vary across Aotearoa New Zealand?",
    summary: "We study screening, breast density and survival, including differences in care and outcomes for wāhine Māori.",
    problem: "Women who receive additional imaging often have a higher underlying risk of breast cancer. This complicates comparisons between screening methods.",
    method: "We evaluate imaging in screening cohorts and use national registry data to study how prognosis varies by tumour subtype and time since diagnosis.",
    detail: "Nick led the analysis for the national 30,000 Voices report. The group has also published studies of multimodal screening and HER2-low breast cancer in New Zealand.",
    heading: "Outcomes",
    outcomes: ["epidemiology", "policy"]
  },
  {
    id: "reproductive-ai",
    area: "Reproductive medicine and embryology",
    question: "Can time-lapse imaging help embryologists decide which embryo to transfer first?",
    summary: "We study embryo development, compare embryos from the same IVF cycle and evaluate ways to automate laboratory reporting.",
    problem: "Embryologists choose among embryos from the same cycle. Outcomes are usually unknown for embryos that were never transferred.",
    method: "We use computer vision to measure the timing of developmental stages and study how these measurements inform the ranking of embryos within a cycle.",
    detail: "We published a model for identifying stages of embryo development. WyldBloom is piloting decision support and laboratory automation in fertility clinics. Whether these tools reduce transfers or save staff time requires separate evaluation.",
    heading: "Outcomes",
    outcomes: ["ml", "product"]
  },
  {
    id: "agricultural-ai",
    area: "Agricultural AI and animal fertility",
    summary: "We study how artificial intelligence can support fertility assessment in livestock."
  },
  {
    id: "statistical-methodology",
    area: "Clinical model validation",
    question: "How can we validate a model when only some outcomes are known?",
    summary: "We study how incomplete outcome labels and verification bias affect estimates of model performance in breast imaging and IVF.",
    problem: "In breast imaging, the decision to biopsy depends in part on how suspicious a finding looks. If only biopsied findings have a definitive diagnosis, evaluating a model on those cases alone can introduce verification bias.",
    method: "We examine how clinicians select cases for follow-up and use sensitivity analyses to assess how assumptions about unobserved outcomes affect estimates of discrimination and calibration.",
    heading: "IVF application",
    detail: "In IVF, we observe transfer outcomes only for embryos selected for transfer. We study what those outcomes can tell us about how well a model ranks all embryos from the same cycle.",
    outcomes: ["validation", "research"]
  }
] as const;

export const aboutContent = {
  profile: {
    name: "Nick Knowlton",
    photo: "/media/nick-knowlton.jpg",
    href: "https://www.massey.ac.nz/massey/expertise/profile.cfm?stref=284822",
    bio: [
      "Dr Nick Knowlton is a Senior Lecturer in Statistics at Massey University. His work translates biomedical data into evidence, clinical tools and decision-support systems in breast cancer, reproductive medicine and medical imaging. He led the analysis for the national 30,000 Voices breast cancer report and is co-founder and CEO of WyldBloom, which is translating embryo-imaging research into technology for IVF clinics.",
      "Nick has previously worked in academic, clinical and commercial diagnostic environments. His earlier work contributed to multivariable diagnostic and risk-assessment systems that progressed into clinical use. This experience shapes his emphasis on external validation, calibration, interpretability, equity and workflow integration. Predictive performance alone is insufficient if a system cannot be trusted, implemented or sustained.",
      "Nick teaches statistics and applied data science, including in Massey’s Master of Analytics, and supervises postgraduate researchers across biomedical AI, clinical analytics and translational science."
    ]
  },
  intro: "The Knowlton Lab builds applied statistics and machine learning for translational biomedical problems. The test is not whether a method performs on a curated benchmark, but whether it remains interpretable, reproducible, and useful once it leaves the sandbox.",
  principles: [
    { title: "Translational first", body: "Frame projects around the decisions, workflows, and deployment constraints encountered in practice." },
    { title: "Interpretability by design", body: "Build methods that collaborators, clinicians, and domain experts can inspect and explain." },
    { title: "Teaching and supervision", body: "Treat research, teaching, supervision, and citizenship as mutually reinforcing work." }
  ],
  affiliations: ["University of Auckland", "Massey University"],
  collaborate: {
    title: "Work with the lab.",
    body: "The lab works with clinicians, laboratories, industry partners and funders on questions in breast cancer, reproductive medicine and biomedical imaging. Email to discuss a project, a data partnership or funding."
  }
} as const;

export const peopleContent = {
  groups: [
    { title: "Breast cancer & epidemiology", people: [
      ["Yuqi Duan", "PhD · Auckland", "Epidemiology of early-onset cancers with a focus on breast cancer", "https://www.linkedin.com/in/yuqi-duan-320300382/"],
      ["Yuting Yang", "PhD · Auckland", "Histological and molecular subtypes of breast cancer in NZ women", "https://www.linkedin.com/in/yang-yuting0501/"],
      ["Rooshan Ghous", "PhD · Massey", "Equity by Design: a code-to-bedside pathway for breast cancer care in NZ", "https://www.linkedin.com/in/rooshan-ghous-9a4a5036/"],
      ["Reihaneh Hosseini", "PhD · Massey", "AI-driven breast cancer screening equity for Aotearoa", "https://www.linkedin.com/in/reihaneh-hosseini-122836237/"],
      ["Duhita Dey", "PhD · Auckland", "Breast cancer incidence, screening, workforce, and economics", "https://www.linkedin.com/in/duhita-dey-359a06120/"],
      ["Miaochun Cai", "PhD · Auckland", "Development and Validation of Time-to-Event Models to Predict Recurrence of Ductal Carcinoma In Situ in New Zealand Women"],
      ["Andrea Grecu", "PhD · Auckland", "Decoding Tumour Genomic Instability from Histopathology in Aotearoa New Zealand", "https://www.linkedin.com/in/andrea-maria-grecu-649147254/"],
      ["Meike Witschel", "PhD · Auckland", "Early-onset breast cancer: spatial tumour ecosystems and microbial signatures"]
    ]},
    { title: "Reproductive AI & methods", people: [
      ["Hooman Misaghi", "PhD · Auckland", "Artificial Intelligence Enabled IVF", "https://www.linkedin.com/in/hooman-misaghi/"],
      ["Grace Donaldson", "PhD · Auckland", "Improving sperm assessment using AI", "https://www.linkedin.com/in/grace-donaldson-674a4b346/"],
      ["Zeyu Liu", "MSc · Massey", "From Stage Classification to Embryo-Level Continuity in Bovine Time-Lapse Imaging"],
      ["Isabeau Pan", "Honours · Auckland · 2026", "Revealing Biological Insights through Interpretable Machine-Learning Models", "https://www.linkedin.com/in/isabeau-pan-b20aa42b7/"]
    ]}
  ],
  alumni: [
    ["Nooriyah Poonawala · MSc, Auckland", "https://www.linkedin.com/in/nooriyahpoonawala/"],
    ["Soo Yeon Kang · MSc, Auckland", "https://www.linkedin.com/in/suyeon-kang-b61100221/"],
    ["Braden Woodhouse · MSc Data Science, Auckland", "https://www.linkedin.com/in/braden-woodhouse/"]
  ]
} as const;

export const contributorLinks: Record<string, string> = {
  "Nicholas Knowlton": "/",
  "Jonathan Marshall": "https://www.massey.ac.nz/search/?q=Jonathan+Marshall",
  "Jonathan Godfrey": "https://www.massey.ac.nz/search/?q=Jonathan+Godfrey",
  "Yongshi Deng": "https://www.massey.ac.nz/search/?q=Yongshi+Deng",
  "Sergio Sclovich": "https://www.massey.ac.nz/search/?q=Sergio+Sclovich"
};

export const teachingContent = {
  philosophy: "If a method can't survive messy data, it doesn't belong in the toolkit.",
  body: "Students explore regression and collinearity in interactive labs and use visual examples to interpret principal components.",
  courses: [
    { code: "161.251", contributors: ["Nicholas Knowlton", "Jonathan Godfrey"], title: "Regression Modelling", href: "https://www.massey.ac.nz/study/courses/regression-modelling-161251/", resources: "/161251/", examples: [
      { label: "Interactive regression labs", href: "/161251/widget/" },
      { label: "Selection, collinearity and shrinkage", href: "/161251/widget/labs/selection-shrinkage.html" }
    ] },
    { code: "161.762", contributors: ["Yongshi Deng", "Sergio Sclovich", "Nicholas Knowlton"], title: "Multivariate Analysis for Big Data", href: "https://www.massey.ac.nz/study/courses/multivariate-analysis-for-big-data-161762/", resources: "/161762/", examples: [
      { label: "Visualising principal components", href: "/161762/slides/lecture4/" }
    ] },
    { code: "161.777", contributors: ["Nicholas Knowlton", "Jonathan Marshall", "Jonathan Godfrey"], title: "Practical Data Mining", href: "https://www.massey.ac.nz/study/courses/practical-data-mining-161777/", resources: "/161324/" },
    { code: "161.101", contributors: ["Sergio Sclovich", "Yongshi Deng"], title: "Statistics", href: "https://www.massey.ac.nz/study/courses/", resources: null },
    { code: "297.101", contributors: ["Nicholas Knowlton", "Jonathan Marshall", "Jonathan Godfrey"], title: "Statistical Data Science", href: "https://www.massey.ac.nz/study/courses/statistical-data-science-297101/", resources: "/297101/" }
  ]
} as const;

export const joinContent = {
  lead: "I take students who want to build things that leave the building.",
  body: "PhD and MSc students across Massey and Auckland work as one methods and manuscript-development environment, with shared meetings, datasets, and translational targets.",
  availability: "I am not accepting new students at present. The next intake will be in 2028.",
  values: ["Rigorous quantitative practice", "Clear communication with domain collaborators", "Reproducible work that survives real data", "Generous, cross-institutional collaboration"],
  send: ["Curriculum vitae", "A short research statement", "Academic transcript"]
} as const;

export const labNews = {
  label: "Lab news",
  heading: "Research, on the gallery wall.",
  body: "Rooshan Ghous's doctoral work on breast cancer survival in Aotearoa became a four-poster art series shown in Algorithm & Aesthetic II at Whitecliffe College, curated by Rob Mills. AI-assisted image generation built from the research questions, with fragments of the study's analysis code printed into each work.",
  href: "https://www.linkedin.com/posts/whitecliffe-college_algorithm-aesthetic-ii-a-risographic-response-activity-7511567383816224768-4C2s",
  linkText: "Exhibition at Whitecliffe ↗"
} as const;
