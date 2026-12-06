import type { Locale } from "@/i18n/config";

const enJobs = [
  { title: "Frontend Engineer", team: "Product", type: "Full-time", place: "Seoul, hybrid remote", body: "Build interfaces that make an agent's run understandable at a glance. React and TypeScript experience required." },
  { title: "Backend Engineer", team: "Platform", type: "Full-time", place: "Seoul, hybrid remote", body: "Design a runtime that retries safely after failure. We want someone curious about distributed systems." },
  { title: "Product Designer", team: "Product", type: "Full-time", place: "Seoul", body: "Design the experience of moments that need judgment, like approvals and exception handling." },
  { title: "Solutions Engineer", team: "Customers", type: "Full-time", place: "Seoul", body: "Listen to a customer's work and help turn it into an automated flow." },
];

const enBenefits = [
  { title: "Focus time", body: "No meetings are scheduled in the morning." },
  { title: "Your own gear", body: "Pick the laptop and monitor you want." },
  { title: "Learning budget", body: "We cover books, courses and conferences." },
  { title: "Hybrid remote", body: "Two days a week, work from anywhere." },
];

const ko = {
  jobs: [
    { title: "프런트엔드 엔지니어", team: "제품", type: "정규직", place: "서울, 하이브리드 근무", body: "에이전트의 실행 과정을 한눈에 이해할 수 있는 화면을 만듭니다. React와 TypeScript 경험이 필요합니다." },
    { title: "백엔드 엔지니어", team: "플랫폼", type: "정규직", place: "서울, 하이브리드 근무", body: "실패해도 안전하게 재시도하는 실행 환경을 설계합니다. 분산 시스템에 관심 있는 분을 찾습니다." },
    { title: "프로덕트 디자이너", team: "제품", type: "정규직", place: "서울", body: "승인과 예외 처리처럼 판단이 필요한 순간의 경험을 설계합니다." },
    { title: "솔루션 엔지니어", team: "고객", type: "정규직", place: "서울", body: "고객의 업무를 듣고 자동화 흐름으로 옮기는 일을 돕습니다." },
  ],
  benefits: [
    { title: "집중 시간", body: "오전에는 회의를 잡지 않습니다." },
    { title: "원하는 장비", body: "쓰고 싶은 노트북과 모니터를 고릅니다." },
    { title: "학습 지원", body: "책, 강의, 콘퍼런스 비용을 지원합니다." },
    { title: "하이브리드 근무", body: "주 2일은 원하는 곳에서 일합니다." },
  ],
};

export const careers: Record<Locale, typeof ko> = { en: { jobs: enJobs, benefits: enBenefits }, ko };
