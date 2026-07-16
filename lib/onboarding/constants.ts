export const ONBOARDING_STEPS = [
  { id: "welcome", path: "/onboarding/welcome", label: "Welcome" },
  { id: "persona", path: "/onboarding/persona", label: "Persona" },
  { id: "stage", path: "/onboarding/stage", label: "Stage" },
  { id: "profile", path: "/onboarding/profile", label: "Profile" },
  { id: "goals", path: "/onboarding/goals", label: "Goals" },
  { id: "experience", path: "/onboarding/experience", label: "Experience" },
  { id: "tour", path: "/onboarding/tour", label: "Tour" },
  { id: "mentor", path: "/onboarding/mentor", label: "Mentor" },
  { id: "summary", path: "/onboarding/summary", label: "Summary" },
  { id: "complete", path: "/onboarding/complete", label: "Enter" },
] as const;

export type OnboardingStepId = (typeof ONBOARDING_STEPS)[number]["id"];

export const PERSONAS = [
  {
    id: "student",
    title: "Student",
    description: "Learning business through practice and safe exploration.",
    icon: "GraduationCap" as const,
  },
  {
    id: "aspiring",
    title: "Aspiring Entrepreneur",
    description: "Validating an idea before taking the leap.",
    icon: "Lightbulb" as const,
  },
  {
    id: "founder",
    title: "Startup Founder",
    description: "Making strategic decisions while running your company.",
    icon: "Rocket" as const,
  },
  {
    id: "smb",
    title: "Small Business Owner",
    description: "Improving practical outcomes in your existing business.",
    icon: "Store" as const,
  },
] as const;

export const STAGES_BY_PERSONA: Record<string, { id: string; label: string; description: string }[]> = {
  student: [
    { id: "exploring", label: "Exploring business", description: "Just starting to learn" },
    { id: "project", label: "Class or project", description: "Working on coursework or a club project" },
    { id: "side", label: "Side idea", description: "Testing a small venture idea" },
  ],
  aspiring: [
    { id: "idea", label: "Have an idea", description: "Researching before committing" },
    { id: "validating", label: "Validating", description: "Testing if the idea is worth pursuing" },
    { id: "prelaunch", label: "Pre-launch", description: "Getting ready to launch soon" },
  ],
  founder: [
    { id: "preseed", label: "Pre-seed", description: "Building product, few or no customers" },
    { id: "seed", label: "Seed", description: "Early revenue or beta traction" },
    { id: "growth", label: "Growth", description: "Scaling with a small team" },
  ],
  smb: [
    { id: "running", label: "Running daily ops", description: "Focused on day-to-day operations" },
    { id: "stable", label: "Stable & profitable", description: "Looking to optimize margins" },
    { id: "growing", label: "Ready to grow", description: "Considering expansion investments" },
  ],
};

export const BUSINESS_TYPES = [
  "E-commerce / Online store",
  "Local service business",
  "SaaS / Software",
  "Food & beverage",
  "Agency / Freelance",
  "Education / Coaching",
  "Other",
];

export const TOP_CONCERNS = [
  "I don't know where to start",
  "Pricing my product or service",
  "Getting my first customers",
  "Hiring vs. staying solo",
  "Managing cash flow",
  "Growing without risking too much",
];

export const GOALS = [
  { id: "learn", label: "Learn how business decisions work" },
  { id: "validate", label: "Validate a business idea" },
  { id: "pricing", label: "Make better pricing decisions" },
  { id: "growth", label: "Find the right growth strategy" },
  { id: "confidence", label: "Build confidence before acting" },
  { id: "plan", label: "Create a clear action plan" },
];

export const EXPERIENCE_LEVELS = [
  {
    id: "beginner",
    label: "Complete beginner",
    description: "New to business — that's perfectly fine.",
  },
  {
    id: "some",
    label: "Some experience",
    description: "I've read, watched, or tried a few things.",
  },
  {
    id: "experienced",
    label: "Experienced",
    description: "I run or have run a business before.",
  },
];

export const TOUR_SLIDES = [
  {
    id: "home",
    title: "Your Command Center",
    description: "Home shows your status, open decisions, and what to tackle next.",
    icon: "LayoutDashboard" as const,
  },
  {
    id: "decisions",
    title: "Structured Decisions",
    description: "Walk through framing, analysis, simulation, and strategy comparison.",
    icon: "ListChecks" as const,
  },
  {
    id: "simulate",
    title: "Safe Simulations",
    description: "Test choices virtually before acting in the real world.",
    icon: "FlaskConical" as const,
  },
  {
    id: "mentor",
    title: "Your AI Mentor",
    description: "Get proactive guidance — not just answers to questions.",
    icon: "Compass" as const,
  },
];

export const MOCK_MENTOR = {
  title: "Start with Idea Validation",
  subtitle:
    "Based on your goals, try a Go/No-Go decision first. It's low risk and builds confidence fast.",
  ctaLabel: "Preview your first decision",
};

export const TIME_OPTIONS = ["A few hours/week", "10+ hours/week", "Full-time focus"];
export const BUDGET_OPTIONS = ["Bootstrap / minimal", "Moderate budget", "Significant investment"];
