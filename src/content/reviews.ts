/*
 * Sample reviews: every person, company and logo here is fictional.
 * To change a logo, replace its file in public/logos/ or point `logo` at a new one.
 * A square image (SVG or PNG) that reads on a dark background fits best.
 */
export const companies = {
  mono: { name: "Mono Commerce", logo: "/logos/mono-commerce.svg" },
  hanbit: { name: "Hanbit Logistics", logo: "/logos/hanbit-logistics.svg" },
  orbit: { name: "Orbit Studio", logo: "/logos/orbit-studio.svg" },
  northfield: { name: "Northfield Supply", logo: "/logos/northfield-supply.svg" },
  lantern: { name: "Paper Lantern", logo: "/logos/paper-lantern.svg" },
  harbor: { name: "Blue Harbor", logo: "/logos/blue-harbor.svg" },
  maple: { name: "Maple Desk", logo: "/logos/maple-desk.svg" },
};

export type Review = { task: string; quote: string; role: string; company: keyof typeof companies };

export const reviewRows: [Review[], Review[]] = [
  [
    { task: "Refunds", quote: "I approve with the evidence in front of me. No more tab hunting.", role: "Support lead", company: "mono" },
    { task: "Invoices", quote: "We only open the ones that don't match.", role: "Settlement manager", company: "hanbit" },
    { task: "Onboarding", quote: "New people start with their accounts ready.", role: "People manager", company: "orbit" },
    { task: "Purchasing", quote: "It asks before it orders. That is why we let it draft.", role: "Operations lead", company: "northfield" },
    { task: "Contracts", quote: "Renewal dates stopped surprising us.", role: "Legal coordinator", company: "lantern" },
  ],
  [
    { task: "Receipts", quote: "The odd receipts come to me with the reason attached.", role: "Finance associate", company: "harbor" },
    { task: "Inquiries", quote: "Each question lands with the right person the first time.", role: "Service manager", company: "maple" },
    { task: "Audit", quote: "I can see who approved what without asking around.", role: "Compliance officer", company: "hanbit" },
    { task: "Retries", quote: "A timeout no longer means starting over.", role: "Platform engineer", company: "mono" },
    { task: "Rollout", quote: "We tested on last month's cases before turning it on.", role: "Team lead", company: "orbit" },
  ],
];
