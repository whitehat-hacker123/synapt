export type Customer = {
  slug: string;
  company: string;
  industry: string;
  title: string;
  summary: string;
  quote: string;
  person: string;
  metrics: { label: string; before: number; after: number; unit: string }[];
  story: { heading: string; body: string }[];
};

export const customers: Customer[] = [
  {
    slug: "hanbit-logistics",
    company: "Hanbit Logistics",
    industry: "Logistics",
    title: "Invoice matching, from three days to half a day",
    summary: "Agents take over the month-end carrier invoice matching, and people only review the mismatches.",
    quote: "What used to be checking everything is now checking only what is wrong.",
    person: "Head of Settlement",
    metrics: [
      { label: "Month-end close time", before: 72, after: 11, unit: "hrs" },
      { label: "Manual checks", before: 4200, after: 310, unit: "items" },
    ],
    story: [
      { heading: "The problem", body: "Every carrier used a different invoice format, so five people spent three days each month-end matching them." },
      { heading: "The fix", body: "Agents read invoices and dispatch records, compare them, and queue only the items with differing amounts or quantities for approval, with evidence attached." },
      { heading: "The result", body: "Staff focus on judging the exceptions, and the close finishes in half a day." },
    ],
  },
  {
    slug: "mono-commerce",
    company: "Mono Commerce",
    industry: "E-commerce",
    title: "Refund replies in under 4 minutes",
    summary: "Agents check order and shipping status, draft a refund proposal, and carry it through once an agent approves.",
    quote: "The time support staff spent hopping between lookup screens is gone.",
    person: "Customer Experience Lead",
    metrics: [
      { label: "First response time", before: 190, after: 4, unit: "min" },
      { label: "Screens per case", before: 6, after: 1, unit: "" },
    ],
    story: [
      { heading: "The problem", body: "A single refund meant opening the order, payment, shipping and inventory screens." },
      { heading: "The fix", body: "Agents query all four at once and propose a refund that fits policy. Anything above a set amount always needs a human to approve." },
      { heading: "The result", body: "Inquiries no longer pile up, even during sales events." },
    ],
  },
  {
    slug: "orbit-studio",
    company: "Orbit Studio",
    industry: "Content production",
    title: "Accounts ready on a new hire's first day",
    summary: "Once hire details are registered, accounts, equipment and welcome emails are prepared in order.",
    quote: "Nobody waits for access on their first day anymore.",
    person: "People Team Manager",
    metrics: [
      { label: "Onboarding prep time", before: 5, after: 1, unit: "hrs" },
      { label: "Missed access requests per month", before: 14, after: 1, unit: "" },
    ],
    story: [
      { heading: "The problem", body: "Each role needs different tools, so checklists often drifted out of sync." },
      { heading: "The fix", body: "Agents build the access list for the role and issue admin rights only after the manager approves." },
      { heading: "The result", body: "Fewer misses, and managers finish with a single approval." },
    ],
  },
];
