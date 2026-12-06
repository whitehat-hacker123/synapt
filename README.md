# Synapt 웹사이트

가상의 AI 업무 자동화 회사 **Synapt(시냅트)** 의 포트폴리오용 웹사이트입니다.
회사, 고객사, 인물, 수치는 모두 실제가 아닙니다.

## 실행

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build && pnpm start
pnpm lint
```

## 구성

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4
- 페이지는 `src/app/[lang]/` 아래에 있습니다.
- 그래픽: 직접 만든 SVG 컴포넌트, [cobe](https://github.com/shuding/cobe) 지구본, Magic UI(연결선), motion, three.js(React Three Fiber, drei)

| 그래픽 | 파일 (`src/components/graphics/`) |
|---|---|
| 첫 화면 3D 노트북 데모 (자동 재생, 스크롤 장면) | `../hero/` |
| 리전 지구본 (끌어서 회전) | `globe.tsx` |
| 홈의 도구 화면 시연 (메일, DB, 결제, 채팅) | `tool-showcase.tsx` |
| 도구 연결선 (제품 페이지) | `integration-beams.tsx` |
| 홈의 가상 후기 라벨 띠 | `review-marquee.tsx` |
| 홈의 제품 소개 장면 (근거 확인, 야간 처리, 재시도, 자동 재생) | `product-showcase.tsx` |
| 승인 카드, 재시도 타임라인 (제품 페이지) | `feature-visuals.tsx` |
| 홈의 도입 전후 시간 비교 (월말 마감, 1초에 12시간) | `month-end-race.tsx` |
| 홈의 세 팀 1년 절감 시간 (자동 재생) | `team-hours.tsx` |
| 절감 시간 계산기와 차트 (요금 페이지) | `savings-calculator.tsx` |
| 자동화 단계 보기 | `workflow-stepper.tsx` |
| 도입 전후 비교, 글 표지, 팀 그림 | `before-after.tsx`, `post-cover.tsx`, `avatar.tsx` |

## 디자인 기준

중심 아이디어는 "사람이 결정하는 순간"입니다. 실행이 흐르다 승인에서 멈추는 장면이 첫 화면이고, 마지막 문의 영역도 승인 요청 형태입니다.

- 색은 상태를 뜻합니다: 파랑(실행 중), 초록(완료), 앰버(사람의 결정). 앰버는 장식에 쓰지 않습니다. 오류는 빨강입니다.
- 서체: 제목 Bricolage Grotesque, 본문 Instrument Sans, 실행 로그와 코드만 Geist Mono.
- 모서리: 데이터는 직각(2px), 승인 카드만 둥글게.
- 스크롤에 반응하는 것은 첫 화면의 3D 노트북 장면, 오른쪽 진행선, 월말 비교(스크롤이 시간), 지구본(스크롤이 회전)입니다. 스크롤 등장 효과(나타나기, 올라오기)는 쓰지 않습니다. 1024px 미만과 모션 줄이기에서는 스크롤 연결과 고정을 끕니다.

- 유리 효과(`.glass`)는 움직이는 것 위에 떠 있는 면에만 씁니다: 헤더, 첫 화면의 설명 패널과 컨트롤. 글, 표, 데이터에는 쓰지 않습니다. 노트북 뒤의 빛은 실행 상태 색을 따릅니다.

값은 `src/app/globals.css`에 있습니다.

## 언어 (영어, 한국어)

주소가 `/en/...`, `/ko/...`로 나뉩니다. 언어 없이 들어오면 `src/proxy.ts`가 헤더에서 고른 언어(쿠키), 없으면 브라우저 언어로 보냅니다. 지원하지 않는 언어는 영어입니다.

- 화면 문구: `src/i18n/en.ts`, `ko.ts`. 한쪽에 빠진 항목이 있으면 타입 검사가 실패합니다.
- 서버 컴포넌트는 `getDict()`(`src/i18n/server.ts`), 클라이언트 컴포넌트는 `useDict()`(`client.tsx`)를 씁니다.
- 사이트 안의 링크는 `LocaleLink`를 씁니다. 언어 접두사 없이 `href="/pricing"`처럼 적습니다.
- 회사·고객사·요금제 이름은 두 언어에서 영어 그대로입니다. 한글 서체는 Pretendard입니다.

## 내용 수정

- 회사명, 메뉴 순서, 사이트 주소: `src/lib/site.ts`. 메뉴 이름과 소개 문구는 `src/i18n/`
- 요금제, 고객 사례, 채용 공고: `src/content/*.ts` (언어별 값이 같은 파일에 있습니다)
- 후기: `src/content/reviews.ts`, 로고 파일은 `public/logos/` (같은 이름으로 덮어쓰면 교체됩니다). 로고 생성 프롬프트는 `docs/logo-prompts.md`
- 블로그: `src/content/blog/en/`, `ko/`에 같은 파일 이름으로 마크다운 추가

## 알아둘 점

- 문의 폼은 입력 검증만 합니다. 전송하거나 저장하지 않습니다.
- 배포하려면 `src/lib/site.ts`의 `url`을 실제 주소로 바꿔야 sitemap과 robots가 맞습니다.
