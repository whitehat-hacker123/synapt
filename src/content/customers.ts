import type { Locale } from "@/i18n/config";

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

const en: Customer[] = [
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

/* Slugs, company names and figures are shared; only the words change. */
const koText: Record<string, Pick<Customer, "industry" | "title" | "summary" | "quote" | "person" | "story"> & { metrics: [string, string][] }> = {
  "hanbit-logistics": {
    industry: "물류",
    title: "송장 대조, 사흘에서 반나절로",
    summary: "월말 운송사 송장 대조를 에이전트가 맡고, 사람은 어긋난 건만 확인합니다.",
    quote: "전부 확인하던 일이 틀린 것만 확인하는 일이 됐습니다.",
    person: "정산팀장",
    metrics: [["월말 마감 시간", "시간"], ["수작업 확인", "건"]],
    story: [
      { heading: "문제", body: "운송사마다 송장 형식이 달라, 월말마다 다섯 명이 사흘 동안 대조했습니다." },
      { heading: "해결", body: "에이전트가 송장과 배차 기록을 읽어 비교하고, 금액이나 수량이 다른 건만 근거를 붙여 승인 대기로 올립니다." },
      { heading: "결과", body: "담당자는 예외 판단에 집중하고, 마감은 반나절에 끝납니다." },
    ],
  },
  "mono-commerce": {
    industry: "이커머스",
    title: "환불 답변을 4분 안에",
    summary: "에이전트가 주문과 배송 상태를 확인해 환불안을 만들고, 상담원이 승인하면 처리합니다.",
    quote: "상담팀이 조회 화면을 오가던 시간이 사라졌습니다.",
    person: "고객경험 리드",
    metrics: [["첫 응답 시간", "분"], ["건당 확인 화면", ""]],
    story: [
      { heading: "문제", body: "환불 한 건에 주문, 결제, 배송, 재고 화면을 모두 열어야 했습니다." },
      { heading: "해결", body: "에이전트가 네 곳을 한 번에 조회해 정책에 맞는 환불안을 제안합니다. 일정 금액 이상은 반드시 사람이 승인합니다." },
      { heading: "결과", body: "할인 행사 기간에도 문의가 밀리지 않습니다." },
    ],
  },
  "orbit-studio": {
    industry: "콘텐츠 제작",
    title: "입사 첫날부터 계정 준비 완료",
    summary: "입사 정보를 등록하면 계정, 장비, 환영 메일이 순서대로 준비됩니다.",
    quote: "첫날에 권한을 기다리는 사람이 없어졌습니다.",
    person: "피플팀 매니저",
    metrics: [["입사 준비 시간", "시간"], ["월간 권한 요청 누락", ""]],
    story: [
      { heading: "문제", body: "직무마다 필요한 도구가 달라 체크리스트가 자주 어긋났습니다." },
      { heading: "해결", body: "에이전트가 직무에 맞는 권한 목록을 만들고, 팀장이 승인한 뒤에만 관리자 권한을 발급합니다." },
      { heading: "결과", body: "누락이 줄고, 팀장은 승인 한 번으로 끝냅니다." },
    ],
  },
};

const ko: Customer[] = en.map((customer) => {
  const { metrics, ...text } = koText[customer.slug];
  return { ...customer, ...text, metrics: customer.metrics.map((metric, i) => ({ ...metric, label: metrics[i][0], unit: metrics[i][1] })) };
});

export const customers: Record<Locale, Customer[]> = { en, ko };
