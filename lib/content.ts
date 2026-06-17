export type FeatureCard = {
  id: string
  eyebrow: string
  title: string
  description: string
  bullets: string[]
  visual: "annotation" | "projects" | "tasks" | "team"
}

export const featureCards: FeatureCard[] = [
  {
    id: "annotate",
    eyebrow: "Annotate",
    title: "Mark it up, never mess it up",
    description:
      "Draw arrows, boxes, and notes right on the photo. Annotations stay editable forever — the original shot is never touched.",
    bullets: [
      "Freehand, arrows, shapes & text",
      "8-color palette with undo/redo",
      "Non-destructive: originals stay pristine",
    ],
    visual: "annotation",
  },
  {
    id: "projects",
    eyebrow: "Organize",
    title: "Projects that organize themselves",
    description:
      "Every photo lands in the right project, grouped by day. Find any shot with tags, search, or straight off the map.",
    bullets: [
      "Map view with project pins",
      "Day-grouped photo grid",
      "Tag filters & instant search",
    ],
    visual: "projects",
  },
  {
    id: "tasks",
    eyebrow: "Get it done",
    title: "Tasks with photographic proof",
    description:
      "Assign to-dos and checklists, attach evidence photos, and discuss in comment threads with @mentions. No more “did anyone handle that?”",
    bullets: [
      "Checklists from reusable templates",
      "Evidence photos on every item",
      "@mention comments & due dates",
    ],
    visual: "tasks",
  },
  {
    id: "team",
    eyebrow: "Collaborate",
    title: "Your whole crew, in sync",
    description:
      "Invite the team by text message, set roles from owner to field tech, and keep every company you work with in its own workspace.",
    bullets: [
      "Owner, admin, manager & standard roles",
      "SMS invites — no emails required",
      "Multiple organizations per account",
    ],
    visual: "team",
  },
]

export type PricingTier = {
  id: string
  name: string
  tagline: string
  price: string
  period: string
  features: string[]
  cta: string
  popular?: boolean
  accentBar: string
  badgeClass: string
}

export const pricingTiers: PricingTier[] = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Document every job",
    price: "$13",
    period: "per user / month",
    features: [
      "1 active project",
      "Up to 3 team members",
      "5 GB photo & video storage",
      "Photos, video & GPS stamps",
      "Annotations & Before/After",
      "PDF reports",
    ],
    cta: "Start free trial",
    accentBar: "bg-tier-basic",
    badgeClass: "bg-tier-basic/10 text-tier-basic",
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For growing crews",
    price: "$40",
    period: "per user / month",
    features: [
      "Everything in Basic",
      "5 active projects",
      "Up to 10 team members",
      "50 GB storage",
      "Tasks, checklists & Pages",
      "Comments & @mentions",
    ],
    cta: "Go Pro",
    popular: true,
    accentBar: "bg-tier-pro",
    badgeClass: "bg-tier-pro/10 text-tier-pro",
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Every tool on the truck",
    price: "$60",
    period: "per user / month",
    features: [
      "Everything in Pro",
      "Unlimited projects",
      "Up to 25 team members",
      "150 GB storage",
      "AR / LiDAR measurement",
      "Dual-camera (PiP) video",
    ],
    cta: "Get Premium",
    accentBar: "bg-tier-premium",
    badgeClass: "bg-tier-premium/10 text-tier-premium",
  },
]

export type SequenceStep = {
  id: string
  eyebrow: string
  title: string
  description: string
  bullets: string[]
  /** Resolved to a mockup screen component in device-sequence.tsx */
  screen: "camera" | "annotation" | "projects" | "report"
  accent: string
}

/** The core daily-workflow narrative for the pinned device sequence. */
export const sequenceSteps: SequenceStep[] = [
  {
    id: "capture",
    eyebrow: "Capture",
    title: "Point, shoot, filed.",
    description:
      "Every shot is stamped with GPS and time, then dropped into the nearest project automatically — before you even lower the phone.",
    bullets: ["GPS + timestamp on every shot", "Nearest-project suggestion", "Photo, video & dual-camera"],
    screen: "camera",
    accent: "var(--color-brand)",
  },
  {
    id: "annotate",
    eyebrow: "Annotate",
    title: "Mark it up, on the spot.",
    description:
      "Draw arrows, boxes, and notes right on the photo. Annotations stay editable forever — the original shot is never touched.",
    bullets: ["Arrows, shapes, freehand & text", "8-color palette, undo/redo", "Non-destructive overlays"],
    screen: "annotation",
    accent: "var(--color-brand-amber)",
  },
  {
    id: "organize",
    eyebrow: "Organize",
    title: "It sorts itself.",
    description:
      "Photos group by day inside the right project. Find any shot from the map, a tag, or instant search.",
    bullets: ["Map view with project pins", "Day-grouped photo grid", "Tags & instant search"],
    screen: "projects",
    accent: "var(--color-tier-pro)",
  },
  {
    id: "report",
    eyebrow: "Report",
    title: "Client-ready in 3 taps.",
    description:
      "Turn a day's captures into a branded PDF — cover page, GPS stamps, and checklist summary — before you leave the driveway.",
    bullets: ["Branded cover & footer", "1, 2 or 4 photos per page", "Share straight from site"],
    screen: "report",
    accent: "var(--color-tier-premium)",
  },
]

export type StorageAddOn = {
  id: string
  size: string
  price: string
  period: string
}

/** Optional cloud storage tiers (Bunny.net), mirrored from the iOS app. */
export const storageAddOns: StorageAddOn[] = [
  { id: "plus50", size: "+50 GB", price: "$5", period: "/mo" },
  { id: "plus250", size: "+250 GB", price: "$18", period: "/mo" },
  { id: "plus1tb", size: "+1 TB", price: "$50", period: "/mo" },
]

export type FaqItem = {
  question: string
  answer: string
}

export const faqItems: FaqItem[] = [
  {
    question: "Does CamFlow work offline?",
    answer:
      "Yes — completely. CamFlow is local-first: capturing, annotating, organizing, and report generation all work with zero signal. Your jobsite doesn't need Wi-Fi, and neither does CamFlow.",
  },
  {
    question: "Where are my photos stored? Do you own my data?",
    answer:
      "Your photos live on your device, in your control. There's no forced cloud upload and no per-photo storage fees. Your data is yours, full stop.",
  },
  {
    question: "What do I need for AR measurement?",
    answer:
      "AR measurement works on any ARKit-capable iPhone. Devices with LiDAR (iPhone Pro models) get the most accurate results, but standard devices work too using plane detection.",
  },
  {
    question: "Can I invite subcontractors or clients?",
    answer:
      "You can invite anyone to your team by text message and control what they can do with roles — from full admin access down to standard members who just capture and view.",
  },
  {
    question: "Is there an Android version?",
    answer:
      "CamFlow is iOS-first so we can go deep on camera quality, AR, and performance. Android is on the radar, but we'd rather ship one great app than two average ones.",
  },
  {
    question: "How does the free trial work?",
    answer:
      "Every new account starts with a 7-day free trial — full access to every feature, including tasks, AR measurement, and dual-camera video, with no credit card required. When the trial ends, pick the plan that fits (Basic, Pro, or Premium) to keep going. Your projects and data stay exactly where they are.",
  },
  {
    question: "Can I export photos without watermarks?",
    answer:
      "Yes. Branded exports add your company logo, timestamp, and GPS to shared photos — great for client updates — but you can always export clean, unbranded originals too.",
  },
]
