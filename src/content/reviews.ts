import type { Locale } from "@/i18n/config";

/*
 * Sample reviews: every person, company and logo here is fictional.
 * To change a logo, replace its file in public/logos/ or point `logo` at a new one.
 * A square image (SVG or PNG) that reads on a dark background fits best.
 */
export const companies = {
  mono: { name: "Mono Commerce", logo: "/logos/mono-commerce.png" },
  hanbit: { name: "Hanbit Logistics", logo: "/logos/hanbit-logistics.png" },
  orbit: { name: "Orbit Studio", logo: "/logos/orbit-studio.png" },
  northfield: { name: "Northfield Supply", logo: "/logos/northfield-supply.png" },
  lantern: { name: "Paper Lantern", logo: "/logos/paper-lantern.png" },
  harbor: { name: "Blue Harbor", logo: "/logos/blue-harbor.png" },
  maple: { name: "Maple Desk", logo: "/logos/maple-desk.png" },
};

export type Review = { task: string; quote: string; role: string; company: keyof typeof companies };

const en: [Review[], Review[]] = [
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

const koText: [string, string, string][][] = [
  [
    ["환불", "근거를 눈앞에 두고 승인합니다. 탭을 뒤질 일이 없어요.", "지원팀장"],
    ["송장", "이제는 안 맞는 것만 열어 봅니다.", "정산 매니저"],
    ["입사 준비", "신규 입사자가 계정이 준비된 채로 시작합니다.", "피플 매니저"],
    ["구매", "주문하기 전에 꼭 묻습니다. 그래서 초안을 맡깁니다.", "운영팀장"],
    ["계약", "갱신일에 놀랄 일이 없어졌습니다.", "법무 담당"],
  ],
  [
    ["영수증", "이상한 영수증은 이유가 붙어서 저에게 옵니다.", "재무 담당"],
    ["문의", "문의가 처음부터 맞는 담당자에게 도착합니다.", "서비스 매니저"],
    ["감사", "누가 무엇을 승인했는지 묻지 않고도 확인합니다.", "컴플라이언스 담당"],
    ["재시도", "시간 초과가 나도 처음부터 다시 하지 않습니다.", "플랫폼 엔지니어"],
    ["도입", "켜기 전에 지난달 사례로 먼저 시험했습니다.", "팀 리드"],
  ],
];

const ko = en.map((row, r) =>
  row.map((review, i) => {
    const [task, quote, role] = koText[r][i];
    return { ...review, task, quote, role };
  }),
) as [Review[], Review[]];

export const reviewRows: Record<Locale, [Review[], Review[]]> = { en, ko };
