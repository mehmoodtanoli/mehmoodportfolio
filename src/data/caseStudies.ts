export interface CaseStudy {
  slug: string;
  title: string;
  formerName: string;
  description: string;
  status: string;
  sections: {
    problem: string;
    users: string;
    features: { label: string; status: "Built" }[];
    architecture: string[];
    decision: string;
    challenges: { title: string; detail: string; nextStep: string }[];
  };
}

export const caseStudies: Record<string, CaseStudy> = {
  natija: {
    slug: "natija",
    title: "Natija",
    formerName: "formerly LabPilot",
    description:
      "A laboratory management system for small diagnostic labs in Pakistan.",
    status: "Core MVP phases 0–4 complete; QA and release preparation pending.",
    sections: {
      problem:
        "Small diagnostic labs may rely on manual registers, slow report lookup, inconsistent rates, paper-based tracking of pending payments, and retyping results.",
      users:
        "Small diagnostic laboratories in Pakistan. The MVP workflow is centered on the lab administrator (LAB_ADMIN).",
      features: [
        { label: "Authentication", status: "Built" },
        { label: "Patient records", status: "Built" },
        { label: "Test catalog and orders", status: "Built" },
        { label: "Result entry", status: "Built" },
        { label: "Reports and browser printing", status: "Built" },
        { label: "Payments", status: "Built" },
        { label: "Basic dashboard", status: "Built" },
        { label: "Laboratory and user administration", status: "Built" },
      ],
      architecture: [
        "React 18 + Vite",
        "Node.js + Express",
        "Prisma ORM",
        "PostgreSQL",
      ],
      decision:
        "Focus the MVP on the lab administrator’s core workflow rather than a broader staff-role system.",
      challenges: [
        {
          title: "One test per order",
          detail:
            "The current API accepts one test definition per order. Selecting multiple tests creates a separate order for each.",
          nextStep: "Support multiple test items within a single order.",
        },
        {
          title: "JSON result values",
          detail:
            "The current result-entry interface accepts JSON values rather than test-specific structured fields.",
          nextStep:
            "Design structured result-entry forms for individual tests.",
        },
      ],
    },
  },
};
