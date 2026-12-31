import avatar1 from "@/assets/img/avatar-1.jpg";
import avatar2 from "@/assets/img/avatar-2.jpg";
import avatar3 from "@/assets/img/avatar-3.jpg";
import avatar4 from "@/assets/img/avatar-4.jpg";
import heroStore from "@/assets/img/hero-store.jpg";
import studioNote from "@/assets/img/studio-note.jpg";
import workAtelier from "@/assets/img/work-atelier.jpg";
import workHalo from "@/assets/img/work-halo.jpg";
import workLumen from "@/assets/img/work-lumen.jpg";

export const IMG = { heroStore, studioNote };

export const CONTACT_EMAIL = "hello@meridian.studio";

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Voices", href: "#voices" },
];

export const CLIENTS = [
  "Lumen & Oat",
  "Atelier Nord",
  "Halo Skin",
  "Northbound Coffee",
  "Vela",
  "Onda Studio",
];

export const STATS: { value: number; decimals?: number; prefix?: string; suffix?: string; label: string }[] = [
  { value: 60, suffix: "+", label: "sites shipped since 2018" },
  { value: 41, prefix: "+", suffix: "%", label: "average conversion lift" },
  { value: 0.9, decimals: 1, suffix: "s", label: "median mobile load time" },
  { value: 9, label: "years independent" },
];

export type Project = {
  id: string;
  client: string;
  sector: string;
  year: string;
  blurb: string;
  headline: string;
  image: string;
  imageAlt: string;
  services: string[];
  timeline: string;
  stack: string[];
  challenge: string;
  approach: string;
  result: string;
  resultLabel: string;
  metrics: { value: string; label: string }[];
  quote: { text: string; author: string; role: string };
};

export const PROJECTS: Project[] = [
  {
    id: "lumen-and-oat",
    client: "Lumen & Oat",
    sector: "Homeware · DTC",
    year: "2025",
    blurb: "A quieter storefront for a Copenhagen homeware label — and a 38% lift in revenue per visitor.",
    headline: "Making slow living feel like a category of one.",
    image: workLumen,
    imageAlt: "Sculptural stoneware vase with dried botanicals from the Lumen & Oat collection",
    services: ["Positioning", "Art direction", "Shopify build", "CRO"],
    timeline: "7 weeks",
    stack: ["Shopify", "Sanity", "Klaviyo"],
    challenge:
      "Lumen & Oat had a loyal following and a store that looked like everyone else's. Traffic was healthy; conversion wasn't. A new collection was launching in eight weeks and needed to feel like the brand, not another theme.",
    approach:
      "We rewrote the story around slow mornings, art-directed a warmer photographic language, and rebuilt the storefront as an editorial journey — collection stories, honest product detail and a one-page checkout. Every template was tested against a single question: does this help someone choose?",
    result: "+38%",
    resultLabel: "revenue per visitor",
    metrics: [
      { value: "+38%", label: "revenue per visitor" },
      { value: "+2.4×", label: "email list growth" },
      { value: "0.8s", label: "largest paint, down from 3.1s" },
    ],
    quote: {
      text: "Meridian didn't just redesign our store — they rethought how we sell. Revenue per visitor is up 38% and the site finally feels like us.",
      author: "Maya Okafor",
      role: "Founder, Lumen & Oat",
    },
  },
  {
    id: "atelier-nord",
    client: "Atelier Nord",
    sector: "Architecture",
    year: "2025",
    blurb: "An image-led portfolio that turns quiet admiration into qualified enquiries.",
    headline: "A portfolio that wins the room before the first call.",
    image: workAtelier,
    imageAlt: "Monochrome concrete facade with geometric shadows, an Atelier Nord project",
    services: ["Positioning", "Web design", "Headless build"],
    timeline: "6 weeks",
    stack: ["React", "Sanity", "Vercel"],
    challenge:
      "The practice's work was exceptional; its website read like a filing cabinet. Prospective clients couldn't tell which projects were relevant to them, and enquiries rarely arrived with a budget or a start date.",
    approach:
      "We organised the portfolio around the questions clients actually ask — scale, sector, process, budget — then gave the photography room to breathe. A restrained grid, careful typography and near-instant page loads keep attention on the buildings.",
    result: "2.1×",
    resultLabel: "qualified enquiries",
    metrics: [
      { value: "2.1×", label: "qualified enquiries" },
      { value: "3:10", label: "average time on site" },
      { value: "96", label: "Lighthouse performance" },
    ],
    quote: {
      text: "The most painless web project we've done. Clear thinking, beautiful work and a build that's genuinely fast. Enquiries doubled within a quarter.",
      author: "Jonas Weber",
      role: "Co-founder, Atelier Nord",
    },
  },
  {
    id: "halo-skin",
    client: "Halo Skin",
    sector: "Skincare · DTC",
    year: "2024",
    blurb: "A skincare brand with great products and a leaky funnel, rebuilt from first scroll to subscription.",
    headline: "Turning a beautiful bottle into a frictionless checkout.",
    image: workHalo,
    imageAlt: "Amber serum bottles arranged on soft cream linen",
    services: ["CRO audit", "Design system", "Shopify Plus"],
    timeline: "9 weeks",
    stack: ["Shopify Plus", "Recharge", "GA4"],
    challenge:
      "Halo's ads were working harder than its website. Mobile shoppers bounced on slow product pages, subscription options were buried, and every new landing page was designed from scratch.",
    approach:
      "We audited forty session recordings, rebuilt the product page around proof and ritual, and made subscribe-and-save the obvious choice. A compact design system now lets the in-house team ship campaign pages in hours, not weeks.",
    result: "−41%",
    resultLabel: "cost per acquisition",
    metrics: [
      { value: "−41%", label: "cost per acquisition" },
      { value: "+27%", label: "subscription mix" },
      { value: "+19%", label: "average order value" },
    ],
    quote: {
      text: "They found a hundred small frictions we'd stopped seeing. Six weeks after launch our cost per acquisition was down 41%.",
      author: "Elin Sørensen",
      role: "Head of Growth, Halo Skin",
    },
  },
];

export const STEPS = [
  {
    n: "01",
    title: "Discover",
    duration: "Week 1",
    copy: "A tight kickoff: goals, audience, analytics and what's really in the way. You leave with a sitemap, a message hierarchy and a plan we both believe in.",
  },
  {
    n: "02",
    title: "Design",
    duration: "Weeks 2–3",
    copy: "Art direction, page designs and a clickable prototype — reviewed live in the browser, not as static PDFs.",
  },
  {
    n: "03",
    title: "Build",
    duration: "Weeks 4–6",
    copy: "Hand-coded, accessible and quick. CMS configured, content migrated and your team trained before launch.",
  },
  {
    n: "04",
    title: "Launch & grow",
    duration: "Week 7 →",
    copy: "QA across devices, analytics and redirects wired, then a 30-day optimisation window to keep improving what matters.",
  },
];

export type Tier = {
  name: string;
  tagline: string;
  monthly: number;
  featured?: boolean;
  cta: string;
  features: string[];
};

export const TIERS: Tier[] = [
  {
    name: "Launch",
    tagline: "One focused project at a time, from blank page to go-live.",
    monthly: 3900,
    cta: "Start a project",
    features: [
      "1 senior designer + 1 engineer",
      "Strategy workshop & sitemap",
      "Up to 8 custom-designed pages",
      "Webflow, Shopify or React build",
      "CMS setup & editor training",
      "Two rounds of revisions",
      "Launch in 6–8 weeks",
    ],
  },
  {
    name: "Studio",
    tagline: "Your ongoing web team for launches, campaigns and continuous improvement.",
    monthly: 6400,
    featured: true,
    cta: "Book a fit call",
    features: [
      "Everything in Launch",
      "Unlimited design & build requests",
      "Two workstreams in parallel",
      "Design system & component library",
      "CRO: A/B tests and funnel fixes",
      "Weekly strategy call",
      "48-hour turnaround on requests",
      "Pause or cancel with 30 days' notice",
    ],
  },
  {
    name: "Partner",
    tagline: "An embedded team for ambitious roadmaps and multi-market rollouts.",
    monthly: 9800,
    cta: "Talk to us",
    features: [
      "Everything in Studio",
      "Three parallel workstreams",
      "Dedicated tech lead & designer",
      "Brand, campaign & landing pages",
      "Performance, SEO & analytics program",
      "Quarterly roadmap planning",
      "Priority Slack channel",
      "24-hour turnaround on requests",
    ],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  metric: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Meridian didn't just redesign our store — they rethought how we sell. Revenue per visitor is up 38% and the site finally feels like us.",
    name: "Maya Okafor",
    role: "Founder, Lumen & Oat",
    avatar: avatar1,
    metric: "+38% revenue per visitor",
  },
  {
    quote:
      "The most painless web project we've done. Clear thinking, beautiful work and a build that's genuinely fast. Enquiries doubled within a quarter.",
    name: "Jonas Weber",
    role: "Co-founder, Atelier Nord",
    avatar: avatar2,
    metric: "2.1× qualified enquiries",
  },
  {
    quote:
      "They found a hundred small frictions we'd stopped seeing. Six weeks after launch our cost per acquisition was down 41%.",
    name: "Elin Sørensen",
    role: "Head of Growth, Halo Skin",
    avatar: avatar3,
    metric: "−41% cost per acquisition",
  },
  {
    quote:
      "I've worked with four agencies in ten years. Meridian is the first that felt like part of my team — and the first whose work I've kept.",
    name: "Naomi Hart",
    role: "Owner, Northbound Coffee",
    avatar: avatar4,
    metric: "3 years — still converting",
  },
];

export const FAQS = [
  {
    q: "How long until we launch?",
    a: "Most sites go live four to eight weeks after kickoff. The biggest variable isn't design or code — it's content and approvals. We'll give you a dated plan in week one and tell you exactly what we need from you and when.",
  },
  {
    q: "Can you work with our existing brand and site?",
    a: "Absolutely. Plenty of clients arrive with a brand they love and a site that isn't doing it justice. We'll keep what works, sharpen the rest, and only propose a new identity when the current one is genuinely holding you back.",
  },
  {
    q: "Who writes the copy?",
    a: "We can. Every project includes messaging and page-level copy direction, and we'll write the full site if you'd like. If you have an in-house writer, we'll give them a clear structure and edit as we go.",
  },
  {
    q: "What do you build on?",
    a: "The right tool for the job: hand-coded React or Next.js for bespoke, content-heavy sites; Shopify for commerce; Webflow when your team wants to own everything visually. No lock-in either way — you own the code, the accounts and the content.",
  },
  {
    q: "What happens after launch?",
    a: "Every launch includes a 30-day optimisation window: analytics reviews, small fixes and a first round of experiments. After that, most clients move to a Studio retainer for continuous improvements.",
  },
  {
    q: "How do payments work?",
    a: "Monthly retainers are billed in advance, with quarterly plans paid per quarter at a 10% discount. Projects under Launch start with a 50% deposit and are invoiced in two or three milestones. No setup fees, no surprise change orders.",
  },
];

export const FOOTER_GROUPS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "Studio",
    links: [
      { label: "Selected work", href: "#work" },
      { label: "Services", href: "#services" },
      { label: "Process", href: "#process" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Client voices", href: "#voices" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
      { label: "hello@meridian.studio", href: "mailto:hello@meridian.studio" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "Instagram", href: "https://www.instagram.com", external: true },
      { label: "LinkedIn", href: "https://www.linkedin.com", external: true },
      { label: "Dribbble", href: "https://dribbble.com", external: true },
      { label: "Read.cv", href: "https://read.cv", external: true },
    ],
  },
];
