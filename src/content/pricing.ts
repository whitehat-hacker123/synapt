import type { Locale } from "@/i18n/config";

type Row = [string, string, string, string];

const enPlans = [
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

const enComparison: Row[] = [
  ["Agents", "3", "20", "Unlimited"],
  ["Runs per month", "2,000", "20,000", "Custom"],
  ["Human approval steps", "1", "5", "Unlimited"],
  ["Run history", "30 days", "1 year", "Custom"],
  ["SSO", "No", "No", "Yes"],
  ["Support", "Email", "Email and chat", "Dedicated engineer"],
];

const enFaqs = [
  { q: "How is a run counted?", a: "One task from start to finish counts as one run. The number of steps in between does not affect the price." },
  { q: "Do agents send payments or messages on their own?", a: "No. You can place an approval step before anything hard to undo, and it will not run until approved." },
  { q: "What happens if I exceed my runs?", a: "Work is not lost. It queues up and we notify the owner, and you can upgrade your plan or continue next month." },
  { q: "Can I cancel an annual plan midway?", a: "Anytime. The remaining period is refunded on a monthly basis." },
];

const koPlanText = [
  { summary: "자동화를 처음 시작하는 한 팀", features: ["에이전트 3개", "월 2,000회 실행", "기본 연동 12종", "실행 기록 30일 보관"] },
  { summary: "승인 흐름이 필요한 여러 부서", features: ["에이전트 20개", "월 20,000회 실행", "모든 연동", "5단계 승인", "실행 기록 1년 보관"] },
  { summary: "보안 검토와 전용 환경", features: ["에이전트 무제한", "실행량 맞춤 설정", "SSO와 감사 기록", "전용 리전", "전담 엔지니어"] },
];

const ko = {
  plans: enPlans.map((plan, i) => ({ ...plan, ...koPlanText[i] })),
  comparison: [
    ["에이전트", "3", "20", "무제한"],
    ["월 실행 수", "2,000", "20,000", "맞춤"],
    ["사람 승인 단계", "1", "5", "무제한"],
    ["실행 기록", "30일", "1년", "맞춤"],
    ["SSO", "없음", "없음", "있음"],
    ["지원", "이메일", "이메일과 채팅", "전담 엔지니어"],
  ] as Row[],
  faqs: [
    { q: "실행 횟수는 어떻게 세나요?", a: "업무 하나를 처음부터 끝까지 처리하면 1회입니다. 중간 단계 수는 요금에 영향이 없습니다." },
    { q: "에이전트가 스스로 결제하거나 메시지를 보내나요?", a: "아니요. 되돌리기 어려운 작업 앞에는 승인 단계를 둘 수 있고, 승인 전에는 실행되지 않습니다." },
    { q: "실행 횟수를 넘으면 어떻게 되나요?", a: "작업은 사라지지 않습니다. 대기열에 쌓고 담당자에게 알리며, 요금제를 올리거나 다음 달에 이어 갈 수 있습니다." },
    { q: "연간 결제를 중간에 해지할 수 있나요?", a: "언제든 가능합니다. 남은 기간은 월 단위로 환불합니다." },
  ],
};

export const pricing: Record<Locale, typeof ko> = { en: { plans: enPlans, comparison: enComparison, faqs: enFaqs }, ko };
