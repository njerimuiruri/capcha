import {
  FileText,
  ScrollText,
  Newspaper,
  GraduationCap,
  Users,
  BookOpen,
  Lightbulb,
} from "lucide-react";

// ─── Publication data ──────────────────────────────────────────────────────────
// Add real publications here. categories: 'journal' | 'policy' | 'working' | 'report' | 'conference' | 'case-study'
// Add new uploads at the bottom with a `dateAdded` ("YYYY-MM-DD") so they show first.
export const publications = [
  // ── Journal Articles ──────────────────────────────────────────────────────
  {
    id: "j1",
    category: "journal",
    title:
      "Climate-Health Data Sovereignty in Sub-Saharan Africa: A Framework Analysis",
    authors: ["Dr. Etse Yawo Dzakpa", "Dr. Vijendra Ingole"],
    year: 2026,
    journal: "Climate and Health Research",
    volume: "Vol. 3, No. 1",
    tags: ["Data Sovereignty", "Climate-Health", "Africa", "SOSCHI"],
    abstract:
      "This paper examines the conceptual and operational dimensions of climate-health data sovereignty in sub-Saharan Africa, introducing the SOSCHI framework as a tool for embedding climate-health surveillance into national health information systems.",
    pdfUrl: null,
    doiUrl: null,
  },
  // ── Policy Briefs ─────────────────────────────────────────────────────────
  {
    id: "p1",
    category: "policy",
    title: "Who Owns the Data That Could Save African Lives?",
    authors: ["CAPCHA Research Team"],
    year: 2026,
    journal: "CAPCHA Evidence Brief",
    volume: "Issue 1",
    tags: ["Data Governance", "Policy", "Africa"],
    abstract:
      "This evidence brief explores questions of data ownership and governance in climate-health contexts across Africa, drawing on the findings of the first CAPCHA Spotlight Series session.",
    pdfUrl: "/document/CAPCHA Evidence brief.pdf",
    doiUrl: null,
  },
  {
    id: "p2",
    category: "policy",
    title: "When Evidence Exists but Policy Doesn’t Move.",
    authors: ["CAPCHA Research Team"],
    year: 2026,
    journal: "CAPCHA Evidence Brief",
    volume: "Issue 2",
    tags: ["Data Governance", "Policy", "Africa"],
    abstract:
      "Africa  has  no  shortage  of  climate–health  evidence.  Research  institutions, practitioners, and regional initiatives continue to generate knowledge that can inform policy, while continental bodies are strengthening climate and health  action.  Yet  despite  this  growing  evidence  base,  policy  uptake  and implementation remain slow. The challenge is no longer producing more evidence, but understanding why existing evidence so often fails to reach and  influence  policy  and  decision-making.  The  bottleneck  lies  in governance:  the  systems,  institutions,  and  processes  that  determine  how evidence moves into decisions, financing, and implementation.",
    pdfUrl: "/document/CAPCHAEvidencebriefNo.2.pdf",
    doiUrl: null,
  },
  {
    id: "p3",
    category: "policy",
    title: "Financing Climate Health Without the Traditional Donor Funding",
    authors: ["CAPCHA Research Team"],
    year: 2026,
    journal: "CAPCHA Evidence Brief",
    volume: "Issue 3",
    tags: ["Data Governance", "Policy", "Africa"],
    abstract:
      "Climate  change  is  increasingly  straining  Africas  health  systems,  yet financing  for  climate-health  action  remains  heavily  dependent  on traditional donors. As climate shocks disrupt health services, infrastructure, and supply chains, there is an urgent need to explore sustainable, locally driven financing mechanisms that can strengthen health system resilience beyond conventional donor funding.",
    pdfUrl: "/document/finance.pdf",
    doiUrl: null,
  },
  {
    id: "p4",
    category: "policy",
    title:
      "From Waste to Wealth: Biodegradation and the Circular Bioeconomy in Africa",
    authors: ["CAPCHA Research Team"],
    year: 2026,
    journal: "CAPCHA Evidence Brief",
    volume: "Issue 4",
    tags: [
      "Biodegradation",
      "Waste Management",
      "Circular Bioeconomy",
      "Africa",
    ],
    abstract:
      "Municipal solid waste in Sub-Saharan Africa is projected to nearly triple by 2050, and 30-70% of it is organic. This brief, drawn from the fourth CAPCHA Spotlight Webinar, shows how composting, anaerobic digestion, bioremediation and black soldier fly technology can cut methane, restore soils and create jobs. It also sets out what is holding back scale-up: weak source separation, limited finance and missing standards.",
    image: "/img/capcha-e.png",
    dateAdded: "2026-11-11",
    pdfUrl: "/document/CAPCHA_Evidence_brief_No_4.pdf",
    doiUrl: null,
  },
  {
    id: "p5",
    category: "policy",
    title:
      "From Invisible Stress to Lifelong Impact: Climate Change and Brain Health Across the Lifespan",
    authors: ["CAPCHA Research Team"],
    year: 2026,
    journal: "CAPCHA Evidence Brief",
    volume: "Issue 5",
    tags: [
      "Brain Health",
      "Mental Health",
      "Eco-anxiety",
      "Climate-Health",
      "Africa",
    ],
    abstract:
      "Drawing on four presentations from a special edition of the CAPCHA Spotlight Webinar Series, this brief shows how heat, air pollution and extreme weather affect brain and mental health from before birth through old age. It looks at the toll on families, eco-anxiety in African contexts, and a four-layer model for integrating mental health into climate resilience, and argues that brain and mental health belong in climate adaptation and disaster policy from the start.",
    image: "/img/capcha-f.png",
    dateAdded: "2026-11-11",
    pdfUrl: "/document/CAPCHA_Evidence_brief_No_5.pdf",
    doiUrl: null,
  },
  {
    id: "p6",
    category: "policy",
    title:
      "Dengue Fever: Diagnostic Gaps and Opportunities for Acute Non-Malarial Febrile Illnesses",
    authors: ["CAPCHA Research Team"],
    year: 2026,
    journal: "CAPCHA Evidence Brief",
    volume: "Issue 6",
    tags: [
      "Dengue",
      "Febrile Illness",
      "Diagnostics",
      "Health Systems",
      "Kenya",
    ],
    abstract:
      "Drawing on Dr. Jack Ogony's presentation at the CAPCHA Spotlight Webinar Series, this brief shows how climate change is expanding the reach of dengue and why many non-malarial fevers go undiagnosed. A study of 380 febrile children in Kisumu and Busia Counties, Kenya, found dengue in nearly a quarter and malaria-dengue co-infection in about one in five, while frontline facilities lack dengue tests and rely on antibiotics and antimalarials. It calls for combined malaria-dengue point-of-care tests, updated fever management guidelines and surveillance linked to climate data.",
    image: "/img/dengue-evidence-brief-6.jpg",
    dateAdded: "2026-12-11",
    pdfUrl: "/document/CAPCHAEvidencebriefNo.6(1).pdf",
    doiUrl: null,
  },
  {
    id: "p6",
    category: "policy",
    title: "2026 Climate and Health Policy Priorities for Kenya",
    authors: [
      "Ann S.W. Irungu",
      "Virginia W. Gacuthi",
      "Dr. Eurallyah J. Akinyi",
      "Francis Oloo",
      "Dr. Joanes Atela",
      "Sophie Matu",
      "Arthur A. Gohole",
      "Dr. Evans Amukoye",
      "Dr. Humphrey Agevi",
      "Dr. Martin Muchangi",
      "Caroline Muthoni",
    ],
    year: 2026,
    journal: "Lancet Countdown Policy Brief",
    volume: "Kenya 2026",
    tags: [
      "Lancet Countdown",
      "Kenya",
      "Heat and Health",
      "Clean Energy",
      "Climate-Health Policy",
      "Early Warning Systems",
    ],
    abstract:
      "Key priority areas for Kenya, supported by evidence from indicators in the 2026 Report of the Lancet Countdown: heat-health protection in affordable housing and informal-settlement upgrading, affordable renewable and zero-emission household energy, and county-level climate and health information in health planning and emergency preparedness. Developed by the Lancet Countdown, ARIN and PECHAN.",
    image: "/img/lancet-countdown-kenya-2026-card.jpg",
    dateAdded: "2026-11-25",
    pdfUrl:
      "/document/Lancet-Countdown-2026-Kenya-Climate-Health-Policy-Priorities.pdf",
    doiUrl: null,
  },
  // ── Working Papers ────────────────────────────────────────────────────────

  // ── Reports ─────────────────────────────────────────────────────────────
  {
    id: "r1",
    category: "report",
    title:
      "The Health, Gender and Climate Nexus in Africa: Webinar Outcome Document",
    authors: [
      "Mansa Africa",
      "Dala Group",
      "Africa Research and Impact Network (ARIN)",
    ],
    year: 2026,
    journal: "Webinar Outcome Document",
    volume: "Session 1 of 5",
    tags: [
      "Gender",
      "Climate-Health",
      "Climate Finance",
      "Agroecology",
      "Africa",
    ],
    abstract:
      "Outcomes from the inaugural webinar of a five-part series convened by Mansa Africa, Dala Group and ARIN on 29 October 2026: why climate shocks are not gender-neutral, and what data, finance, community knowledge and accountability an integrated climate, health and gender response needs.",
    image: "/img/health-gender-climate-nexus-card.jpg",
    dateAdded: "2026-11-26",
    pdfUrl: "/document/Climatehealthandgendernexusoutcomedocument.pdf",
    doiUrl: null,
  },

  // ── Conference Papers ─────────────────────────────────────────────────────

  // ── Case Studies ─────────────────────────────────s─────────────────────────
  {
    id: "cs1",
    category: "case-study",
    title:
      "How Restoring Boreholes is Transforming Health, Communities and Climate Resilience in Uganda",
    authors: ["Ann Irungu", "Virginia Wamboi", "Maria Nailantei"],
    year: 2026,
    journal: "CAPCHA Case Study Collection",
    volume: "Case Study",
    tags: [
      "Water Security",
      "Climate Resilience",
      "Uganda",
      "Community Health",
      "SCIF",
    ],
    abstract:
      "Across Lyantonde, Kabarole and Kalungu districts in Uganda, the Sustainable Climate Impact Fund rehabilitated over 70 non-functional boreholes and installed three solar-powered water systems, training Water User Committees and hand pump mechanics to keep them running. The initiative now reaches more than 200,000 people and has helped avoid an estimated 79,000 tonnes of CO2e by cutting firewood use for boiling water, showing how restoring basic water infrastructure strengthens health, gender equity and climate resilience together.",
    image: "/img/howtorestoreboreholes.jpg",
    pdfUrl:
      "/document/How Restoring Boreholes is Transforming Health, Communities and Climate Resilience in Uganda (1).pdf",
    doiUrl: null,
  },
  {
    id: "cs2",
    category: "case-study",
    title:
      "Rethinking Digital Climate Innovation for Mothers Living Through Extreme Heat",
    authors: ["Ann Irungu", "Virginia Wamboi", "Maria Nailantei"],
    year: 2026,
    journal: "CAPCHA Case Study Collection",
    volume: "Case Study",
    tags: [
      "Extreme Heat",
      "Maternal Health",
      "Digital Health",
      "Early Warning Systems",
      "South Africa",
    ],
    abstract:
      "The HIGH Horizons project built MotherHeat Alert, a smartphone-based heat early warning system for pregnant and postpartum women, piloted in Sweden, South Africa and Zimbabwe. Testing with 200 women in Mamelodi, South Africa showed that connectivity and device gaps, and trusted support from nurses and community health workers, mattered as much as the technology itself in helping mothers act on heat warnings.",
    image: "/img/rethinkingdigital.jpg",
    pdfUrl:
      "/document/Rethinking Digital Climate Innovation for Mothers Living Through Extreme Heat (1).pdf",
    doiUrl: null,
  },
  {
    id: "cs3",
    category: "case-study",
    title:
      "From Voice to Action: What Nigeria's Young Climate-Health Leaders Taught Us",
    authors: [
      "Chris Bassey",
      "Ann Irungu",
      "Virginia Wamboi",
      "Maria Nailantei",
    ],
    year: 2026,
    journal: "CAPCHA Case Study Collection",
    volume: "Blog Post",
    tags: [
      "Youth Engagement",
      "Climate-Health Policy",
      "Nigeria",
      "Advocacy",
      "Youths4Action",
    ],
    abstract:
      "The Amplifying Youth Voices for Climate-Health Action Youth Pre-Conference, convened in Abuja by Nigeria Health Watch, reached 357 participants and produced the Green Print Manifesto and the Youths4Action advocacy platform. The experience showed that young people need more than a seat at the table: they need funding, mentorship and clear pathways that turn their ideas into lasting climate-health action.",
    image: "/img/capcha-a.png",
    dateAdded: "2026-10-02",
    pdfUrl: "/document/Chris Basey Blog.pdf",
    doiUrl: null,
  },
  {
    id: "cs4",
    category: "case-study",
    title:
      "How Theatre is Changing the Conversation on Plastic Pollution in Lake Victoria, Kisumu, Kenya",
    authors: ["Edwin Koga", "Ann Irungu", "Virginia Wamboi", "Maria Nailantei"],
    year: 2026,
    journal: "CAPCHA Case Study Collection",
    volume: "Blog Post",
    tags: [
      "Plastic Pollution",
      "Community Engagement",
      "Lake Victoria",
      "Kenya",
      "Theatre for Change",
    ],
    abstract:
      "Amazon Theatrix Ensemble's 'Voice of Sango' initiative used spoken word and community theatre to help fisherfolk communities around Lake Victoria link plastic pollution and untreated waste to declining fish stocks, a decline many had attributed to divine punishment. The experience shows how participatory, inclusive communication can make climate and environmental risks tangible and locally owned.",
    image: "/img/capcha-b.png",
    dateAdded: "2026-10-02",
    pdfUrl:
      "/document/HOW THEATRE IS CHANGING THE CONVERSATION ON PLASTIC POLLUTION IN LAKE VICTORIA, KISUMU, KENYA.pdf",
    doiUrl: null,
  },
  {
    id: "cs5",
    category: "case-study",
    title:
      "When Climate Plans Meet Reproductive Health: Lessons from Kasese District, Uganda",
    authors: [
      "Muhereza Dancan",
      "Ann Irungu",
      "Virginia Wamboi",
      "Maria Nailantei",
    ],
    year: 2026,
    journal: "CAPCHA Case Study Collection",
    volume: "Blog Post",
    tags: [
      "Climate Adaptation Planning",
      "Sexual and Reproductive Health",
      "Gender Equality",
      "Uganda",
      "District Climate Action Plan",
    ],
    abstract:
      "Under the PROMISE Phase II programme, Reproductive Health Uganda supported Kasese District to develop a costed District Climate Action Plan that integrates sexual and reproductive health and rights (SRHR) and gender equality from the start. Built through a multisectoral, locally led process, the plan (estimated at USD 14.75 million) was approved by the district council and launched in September 2024, and the district has since increased budget allocations for SRHR and gender-related interventions. The case shows how national climate law can be localised into district action, while highlighting funding constraints that threaten implementation.",
    image: "/img/capcha-c.png",
    dateAdded: "2026-10-28",
    pdfUrl: "/document/MuherezaDancanBlogPost.pdf",
    doiUrl: null,
  },
  {
    id: "cs6",
    category: "case-study",
    title: "How Communities Are Rethinking Climate-Health Preparedness",
    authors: [
      "Olaitan Femi-Falade",
      "Ann Irungu",
      "Virginia Wamboi",
      "Maria Nailantei",
    ],
    year: 2026,
    journal: "CAPCHA Case Study Collection",
    volume: "Blog Post",
    tags: [
      "Climate-Health Preparedness",
      "Faith-Based Engagement",
      "Community Ambassadors",
      "Flooding",
      "New York City",
    ],
    abstract:
      "The Climate & Health Equity Forum for Research, Leadership & Action (CHEF) trained Community Climate & Health Ambassadors and piloted the Rainproof Calvary project with a Nigerian church in Brooklyn to help immigrant and underserved communities prepare for flooding and other climate-health risks. Delays in accessing hospital and clinical data limited how quickly outreach could be targeted, showing the need to act before perfect data is available. The experience points governments toward trusted community networks and systems that connect environmental and health data to timely decisions.",
    image: "/img/capcha-d.png",
    dateAdded: "2026-10-28",
    pdfUrl: "/document/OlaitanFemi-FaladeBlogPost.pdf",
    doiUrl: null,
  },
  {
    id: "cs7",
    category: "case-study",
    title: "Inside Uganda's Youth-Led Experiment in Turning Waste into Wealth",
    authors: [
      "Dr. Morris Chris Ongom",
      "Ann Irungu",
      "Virginia Wamboi",
      "Maria Nailantei",
    ],
    year: 2026,
    journal: "CAPCHA Case Study Collection",
    volume: "Blog Post",
    tags: [
      "Circular Economy",
      "Waste Management",
      "Youth Entrepreneurship",
      "Green Finance",
      "Uganda",
    ],
    abstract:
      "In Lira, Soroti and Gulu, the Global Forum for Development (GLOFORD) Uganda's Wealth from Waste initiative trains young people to sort, recycle and upcycle waste into briquettes, compost and crafts, backed by low-interest micro green innovation funds, mentorship and market linkages. Slow household waste separation, uneven loan repayment and fluctuating demand showed that training and finance alone are not enough: young waste-based enterprises also need reliable raw materials, stronger markets and sustained community participation.",
    image: "/img/wealthfromwaste.jpg",
    dateAdded: "2026-11-17",
    pdfUrl: "/document/blogpost1.pdf",
    doiUrl: null,
  },
  {
    id: "cs8",
    category: "case-study",
    title:
      "Beyond the Numbers: What Nigeria's Youth Climate-Health Engagement Revealed",
    authors: ["Anwuli Peter", "Ann Irungu", "Virginia Wamboi", "Maria Nailantei"],
    year: 2026,
    journal: "CAPCHA Case Study Collection",
    volume: "Blog Post",
    tags: [
      "Youth Engagement",
      "Climate-Health Policy",
      "Nigeria",
      "Inclusion",
      "Green Print Manifesto",
    ],
    abstract:
      "More than 350 young people gathered in Abuja for Nigeria Health Watch's Future of Health Youth Pre-Conference 2024, themed \"Amplifying Youth Voices for Climate Health Actions\". Most participants reported a better understanding of how climate change affects health, and the #Youths4ClimateActionsNG campaign passed 40,000 social media impressions, but women made up only about a third of the radio audience. The experience shows that reach is not the same as inclusion, and that youth recommendations such as the Green Print Manifesto need follow-up to turn into community action, research and policy.",
    image: "/img/youth-preconference-nigeria.jpg",
    dateAdded: "2026-12-11",
    pdfUrl: "/document/ClimateChangePre-ConferenceAnwuliPeter.pdf",
    doiUrl: null,
  },
];

// ─── Categories config ────────────────────────────────────────────────────────
export const PUBLICATION_CATEGORIES = [
  {
    id: "all",
    label: "All Publications",
    icon: BookOpen,
    color: "bg-[#021d49]",
  },
  {
    id: "journal",
    label: "Journal Articles",
    icon: GraduationCap,
    color: "bg-[#0e8601]",
  },
  {
    id: "policy",
    label: "Evidence Briefs",
    icon: ScrollText,
    color: "bg-[#ff9500]",
  },
  {
    id: "working",
    label: "Working Papers",
    icon: FileText,
    color: "bg-indigo-600",
  },
  { id: "report", label: "Reports", icon: Newspaper, color: "bg-rose-600" },
  {
    id: "conference",
    label: "Conference Papers",
    icon: Users,
    color: "bg-teal-600",
  },
  {
    id: "case-study",
    label: "Blog Posts",
    icon: Lightbulb,
    color: "bg-cyan-600",
  },
];

export const publicationCategoryMap = Object.fromEntries(
  PUBLICATION_CATEGORIES.map((c) => [c.id, c]),
);

// Newest first. `dateAdded` ("YYYY-MM-DD", the day the document was uploaded)
// gives an exact position; entries without it fall back to 1 Jan of their
// year. Ties put the later entry in the list first, so newer uploads lead.
const parseDateAdded = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const publicationSortDate = (pub) =>
  pub.dateAdded ? parseDateAdded(pub.dateAdded) : new Date(pub.year, 0, 1);

export const publicationDisplayDate = (pub) =>
  pub.dateAdded
    ? parseDateAdded(pub.dateAdded).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : String(pub.year);

export const publicationsByRecency = publications
  .map((pub, index) => ({ pub, index }))
  .sort(
    (a, b) =>
      publicationSortDate(b.pub) - publicationSortDate(a.pub) ||
      b.index - a.index,
  )
  .map(({ pub }) => pub);
