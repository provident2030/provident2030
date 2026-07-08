export const site = {
  name: "Provident Global Services",
  shortName: "Provident",
  tagline: "Consulting that moves the needle.",
  domain: "providentglobalservices.com",
  email: "hello@providentglobalservices.com",
  phone: "+1 (555) 018-2200",
  address: "One Corporate Plaza, Suite 900",
  cityRegion: "Global — remote & on-site engagements",
  nav: [
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export const services = [
  {
    slug: "strategy",
    title: "Strategy & Growth",
    summary:
      "Sharpen your direction with market analysis, competitive positioning, and pragmatic growth roadmaps you can actually execute.",
    points: [
      "Market entry & expansion planning",
      "Growth strategy & business modelling",
      "M&A and partnership advisory",
    ],
    icon: "compass",
  },
  {
    slug: "operations",
    title: "Operations & Efficiency",
    summary:
      "Streamline how work gets done. We redesign processes, cut waste, and build the operating rhythms that scale.",
    points: [
      "Process re-engineering",
      "Cost optimization & margin recovery",
      "Supply chain & vendor management",
    ],
    icon: "gauge",
  },
  {
    slug: "technology",
    title: "Technology Advisory",
    summary:
      "Turn technology into an advantage with clear roadmaps, sensible architecture, and delivery that ships.",
    points: [
      "Digital transformation roadmaps",
      "Cloud & data strategy",
      "Automation & AI adoption",
    ],
    icon: "chip",
  },
  {
    slug: "talent",
    title: "Talent & Organization",
    summary:
      "Align your people and structure to your strategy so the right work gets done by the right teams.",
    points: [
      "Organization design",
      "Change management",
      "Leadership & capability building",
    ],
    icon: "users",
  },
] as const;

export const stats = [
  { value: "18+", label: "Years of combined advisory experience" },
  { value: "120+", label: "Engagements delivered worldwide" },
  { value: "30+", label: "Industries served" },
  { value: "94%", label: "Clients who re-engage us" },
] as const;

export const processSteps = [
  {
    title: "Discover",
    body: "We listen first. A focused diagnostic uncovers what's really holding you back and where the fastest wins are.",
  },
  {
    title: "Design",
    body: "We co-create a plan with your team — grounded in your context, sized to your resources, and tied to clear metrics.",
  },
  {
    title: "Deliver",
    body: "We roll up our sleeves alongside you, drive execution, and adjust as reality unfolds — not just a slide deck.",
  },
  {
    title: "Sustain",
    body: "We hand over capabilities, not dependencies — so the results outlast the engagement.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Provident cut through the noise fast. Within a quarter we had a plan the whole leadership team believed in — and the operating discipline to hit it.",
    name: "Anita Rao",
    role: "COO, mid-market manufacturer",
  },
  {
    quote:
      "They didn't hand us a deck and leave. They stayed in the trenches until the new process was live and our people owned it.",
    name: "Daniel Okafor",
    role: "VP Operations, logistics group",
  },
  {
    quote:
      "The technology roadmap paid for itself in the first year. Practical, vendor-neutral, and refreshingly free of jargon.",
    name: "Sarah Bergstrom",
    role: "CFO, professional services firm",
  },
] as const;
