export const plans = [
  {
    name: "Starter",
    summary: "For a single team starting out with automation",
    monthly: 39,
    yearly: 31,
    features: ["3 agents", "2,000 runs per month", "12 core integrations", "30-day run history"],
    featured: false,
  },
  {
    name: "Team",
    summary: "For several departments that need approval workflows",
    monthly: 119,
    yearly: 95,
    features: ["20 agents", "20,000 runs per month", "All integrations", "5-step approvals", "1-year run history"],
    featured: true,
  },
  {
    name: "Enterprise",
    summary: "For security review and dedicated environments",
    monthly: null,
    yearly: null,
    features: ["Unlimited agents", "Custom run volume", "SSO and audit log", "Dedicated region", "Dedicated engineer"],
    featured: false,
  },
];

export const comparison: [string, string, string, string][] = [
  ["Agents", "3", "20", "Unlimited"],
  ["Runs per month", "2,000", "20,000", "Custom"],
  ["Human approval steps", "1", "5", "Unlimited"],
  ["Run history", "30 days", "1 year", "Custom"],
  ["SSO", "No", "No", "Yes"],
  ["Support", "Email", "Email and chat", "Dedicated engineer"],
];

export const faqs = [
  { q: "How is a run counted?", a: "One task from start to finish counts as one run. The number of steps in between does not affect the price." },
  { q: "Do agents send payments or messages on their own?", a: "No. You can place an approval step before anything hard to undo, and it will not run until approved." },
  { q: "What happens if I exceed my runs?", a: "Work is not lost. It queues up and we notify the owner, and you can upgrade your plan or continue next month." },
  { q: "Can I cancel an annual plan midway?", a: "Anytime. The remaining period is refunded on a monthly basis." },
];
