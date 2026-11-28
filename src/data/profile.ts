// Content for the homepage. Edit here to update the site.

export const MONARC_URL = "https://www.monarcengineering.com";
export const MONARC_PORTFOLIO_URL = "https://www.monarcengineering.com/portfolio";
export const MONARC_EMAIL = "info@monarcengineering.com";

export const about = {
  title: "About me",
  paragraphs: [
    "I'm a technical founder based in Kampala, Uganda.",
    "I founded Monarc Engineering to build software that solves the physical-world inefficiencies holding economies back. We find the problems causing the most friction and build the specialised systems that solve them at scale.",
    "Alongside Monarc, I'm Engineering Manager at Amplified Access, where we research and develop solutions in Natural Language Processing and its applications in community agency.",
  ],
};

export const monarc = {
  name: "Monarc Engineering",
  role: "Founder & CEO",
  tagline: "Architecting the next era",
  description:
    "We start with the smallest variable that breaks at scale, use data to shape the system and move deliberately, only where the impact is real.",
  ventures: [
    {
      name: "Blaze",
      image: "/images/monarc/ventures/blaze.webp",
      url: "https://blazedeliveries.com",
      sector: "Logistics",
      description:
        "Fleet management and route optimisation for delivery operations: automated dispatch, multi-stop routing, live driver tracking and proof of delivery.",
    },
    {
      name: "Gigz",
      image: "/images/monarc/ventures/gigz.webp",
      url: "https://thegigzapp.com",
      sector: "Productivity",
      description:
        "The workspace for growing teams. Hiring, projects and sprints, people records, leave and document signing live in one place, so a growing team runs on one system instead of a stack of disconnected tools.",
    },
    {
      name: "Zones",
      image: "/images/monarc/ventures/zones.webp",
      url: MONARC_PORTFOLIO_URL,
      sector: "Real Estate",
      description:
        "Blockchain-backed land and property management with precision GIS mapping. Verifiable ownership, transacted without intermediaries.",
    },
    {
      name: "Beta",
      image: "/images/monarc/ventures/beta.webp",
      url: MONARC_PORTFOLIO_URL,
      sector: "Fintech",
      description:
        "A peer-to-peer prediction market where users create and trade positions on any real-world outcome.",
    },
    {
      name: "Occurances",
      image: "/images/monarc/ventures/occurances.webp",
      url: "https://occurances.com",
      sector: "Fintech",
      description:
        "A tap-to-pay payment facilitator for Ugandan vendors. Accept bank cards and mobile money funded cards on one Android phone or counter terminal, get paid into an MTN MoMo or Airtel Money wallet, and email receipts in a tap.",
    },
  ],
  lab: {
    papers: [
      {
        title: "How We Approach Building With AI",
        image: "/images/monarc/lab/alan-turing.webp",
        url: "https://www.monarcengineering.com/lab/how-we-approach-building-with-ai",
        description:
          "A framework for evaluating, integrating and governing AI systems in production, from use-case assessment through deployment, cost modelling and failure design.",
      },
      {
        title: "Unicorn vs Elephant: Two Models for Building Enduring Companies",
        image: "/images/monarc/lab/elephant.webp",
        url: "https://www.monarcengineering.com/lab/unicorn-vs-elephant-startups",
        description:
          "Growth-at-all-costs unicorn models versus durable, cash-efficient elephant companies, and the strategic and technical implications of each.",
      },
      {
        title: "The Economic Cost of Legacy Infrastructure",
        image: "/images/monarc/lab/legacy.webp",
        url: "https://www.monarcengineering.com/lab/the-effect-of-legacy-systems-on-an-economy",
        description:
          "How outdated government and enterprise infrastructure creates compounding drag on productivity, and the engineering interventions that break the cycle.",
      },
      {
        title: "How to Choose the Right Tech Stack",
        image: "/images/monarc/lab/stack.webp",
        url: "https://www.monarcengineering.com/lab/how-to-choose-the-right-tech-stack",
        description:
          "A decision framework accounting for talent availability, operational maturity, infrastructure constraints and long-term maintainability.",
      },
    ],
    research: [
      {
        name: "Autonomous Driving System",
        area: "IoT",
        image: "/images/monarc/lab/self-driving.webp",
        url: "https://www.monarcengineering.com/lab/autonomous-driving-system",
        description:
          "Research into sensor fusion, edge inference and regulatory pathways for autonomous vehicles built for African road infrastructure.",
      },
      {
        name: "Semiconductor & AI Compute Mega-Factory",
        area: "AI",
        image: "/images/monarc/lab/datacenters.webp",
        url: "https://www.monarcengineering.com/lab/semiconductor-ai-compute-mega-factory",
        description:
          "Feasibility study and design specification for a continent-scale AI compute facility: power, cooling, supply chain and sovereignty.",
      },
      {
        name: "Immutable Document Registries",
        area: "Blockchain",
        image: "/images/monarc/lab/blockchain.webp",
        url: "https://www.monarcengineering.com/lab/immutable-document-registries",
        description:
          "A blockchain-anchored system for land titles, academic credentials and legal contracts, with verifiable access and no central gatekeeper.",
      },
      {
        name: "Autonomous Delivery System",
        area: "Project",
        image: "/images/monarc/lab/autodelivery.webp",
        url: "https://www.monarcengineering.com/lab/autonomous-delivery-system",
        description:
          "Last-mile autonomous delivery for East African cities using coordinated drone and ground-robot platforms.",
      },
    ],
  },
};

export const alsoLeading = {
  name: "Amplified Access",
  url: "https://amplifiedaccess.org",
  role: "Engineering Manager",
  description:
    "Leading the engineering team on AI research into Natural Language Processing and how it can give communities more agency.",
  projects: [
    {
      name: "Watchtower",
      image: "/images/amplified-access/watchtower.webp",
      url: "https://thewatchtower.tech",
      sector: "Civic Tech",
      description:
        "Incident monitoring and reporting for civil society organisations: structured reports, real-time alerts, geolocated incident maps and AI-assisted analysis, in 10 languages.",
    },
    {
      name: "CommonMind",
      image: "/images/amplified-access/common-mind.webp",
      url: "https://common-mind.amplifiedaccess.org",
      sector: "AI Research",
      description:
        "Open AI infrastructure for civic speech. Models, corpora, benchmarks and tools for understanding public discourse in languages beyond the mainstream.",
    },
    {
      name: "The Action Challenge",
      image: "/images/amplified-access/action-challenge.webp",
      url: "https://action-challenge.amplifiedaccess.org",
      sector: "Community",
      description:
        "Turns ideas into practical community action. Spot something that could be better, plan a fix, act on it and share the story to inspire others.",
    },
  ],
};

export type JourneyItem = {
  role: string;
  org: string;
  period: string;
  note?: string;
};

export const journey: JourneyItem[] = [
  {
    role: "Founder & CEO",
    org: "Monarc Engineering",
    period: "May 2026 – Present",
    note: "Leadership and business development",
  },
  {
    role: "Back End Developer",
    org: "A2SV | Africa to Silicon Valley",
    period: "Jan 2026 – Jun 2026",
    note: "Contract, remote",
  },
  {
    role: "Engineering Manager",
    org: "Amplified Access",
    period: "Oct 2025 – Present",
    note: "AI research into NLP and its applications in community agency",
  },
  {
    role: "Independent Consultant",
    org: "Amplified Access",
    period: "May 2025 – Oct 2025",
  },
  {
    role: "Chief Technology Officer",
    org: "Xapisoft",
    period: "Nov 2024 – Oct 2025",
  },
  {
    role: "Full Stack Engineer",
    org: "Xapisoft",
    period: "May 2024 – Nov 2024",
  },
  {
    role: "Software Engineer",
    org: "KisoFresh",
    period: "Jan 2024 – May 2024",
  },
];
