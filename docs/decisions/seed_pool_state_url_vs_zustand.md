# 시드풀 필터·선택 블록 상태를 URL로 관리

> 작성일: 2026-09-01

## 맥락

시드풀(§7)에서 상품기획자가 필터(LG 제품 카테고리, LG 연관성 사분면, 키워드)를 걸고 블록을 선택해 상세를 연 화면을, 다른 기획자에게 URL만 복사해서 그대로 공유하고 싶다는 요구가 나왔다. 기존 plan_spec.md §10에는 이 상태들이 전역 클라이언트 상태로 Zustand에 들어가는 것으로 정의돼 있었는데, Zustand는 브라우저 로컬 상태라 URL 복사만으로는 다른 사람에게 전달되지 않는다.

## 결정

시드풀의 필터 선택 상태와 선택된 블록(상세 패널에 표시 중인 트렌드 id)은 Zustand가 아니라 **URL search params를 source of truth로** 관리한다. TanStack Router의 `validateSearch`에 Zod 스키마를 지정해 파싱·기본값·타입을 보장한다.

## 근거

- URL 자체가 상태를 담으므로 "URL 복사 = 화면 공유"가 별도 구현 없이 성립한다.
- Zod 스키마로 파싱하면 잘못된/누락된 쿼리 파라미터에도 기본값으로 안전하게 fallback된다.
- 같은 상태를 Zustand에도 중복 저장하면 뒤로가기·URL 직접 수정 시 두 상태가 어긋날 수 있어, source of truth를 하나로 유지한다.

## 버린 대안

- **Zustand 유지 + URL 동기화 레이어 추가**: 상태가 두 곳에 존재해 동기화 로직과 어긋날 여지가 생김. 지금 요구사항(단순 링크 공유)에는 과함.
- **서버에 화면 상태 저장 후 공유 링크 발급**: 백엔드 계약이 늘고 인프라가 필요함. 필터·선택 상태는 URL만으로 충분히 표현 가능해 불필요.

## 영향

- plan_spec.md §10(상태 관리)를 서버 상태 / URL 상태 / 클라이언트 상태 3분류로 갱신, 필터·선택 블록을 URL 상태로 이동.
- Zod는 v4를 쓰므로 `validateSearch`에 스키마를 바로 전달한다 (`@tanstack/zod-adapter`는 Zod v3 전용이라 불필요).
- 앞으로 "화면을 그대로 공유해야 하는 상태"가 새로 생기면 Zustand가 아니라 URL(search params)부터 검토한다.

## 추가 결정 — SideNav 이동 시 필터 유지 (2026-09-02)

URL을 source of truth로 쓰면 "SideNav로 다른 페이지 갔다가 Seed Pool로 돌아왔을 때" 쿼리스트링이 없는 `/seed-pool` 링크로 이동하므로 필터가 초기화된다. 이 경우에도 필터를 유지하려면:

- **GlobalSideNav의 Seed Pool 링크가 마지막으로 머물렀던 `/seed-pool` URL(pathname+search)을 기억했다가, 그 URL로 이동**하도록 한다. Zustand에 필터 값을 복제 저장하지 않고, "마지막 URL 문자열을 기억한다"는 탐색 상태만 GlobalSideNav 컴포넌트 로컬에 둔다 — 필터의 source of truth는 여전히 URL 하나다.
- **구현은 Seed Pool 필터(§7)의 `validateSearch` 스키마와 함께 진행한다.** `/_app/seed-pool` 라우트에 아직 `validateSearch`가 없어 생성된 라우트 타입의 search가 `{}`로 고정돼 있고(`routeTree.gen.ts`), 그 상태에서는 `Link`의 `search` prop에 유의미한 값을 타입 세이프하게 실을 수 없다. 스키마가 생기기 전에는 메커니즘만 먼저 만들어둘 수 없다.
