# 블록 색을 LG 연관성 대신 사업부로 정하고 연관성 필터를 폐지

> 작성일: 2026-09-20

## 맥락

시드풀 블록의 색은 LG 연관성 사분면(미래/혁신/안정/확장사업)으로 정했고, 상단 필터 바로
그 4종을 켜고 끌 수 있었다(plan_spec §7.1·§7.3, 당시 분류 축 2). 블록 색 매핑이
사업부(키친/리빙/빌트인·쿠킹/부품) 기준으로 바뀌면서 연관성 분류와 필터가 화면에서
사라졌다.

## 결정

**LG 연관성 분류 축과 필터를 폐지하고, 블록 색을 사업부로 정한다.** 프론트의
`SeedPoolProperty`·`RelationType`을 없애고 `BusinessDivision`(`src/types/businessDivision.ts`)
하나로 통일한다. `Seed`는 `property`·`category`를 합쳐 `businessDivision`만 가지고, API
응답 타입의 `relationType`은 `businessDivision`으로 교체한다.

## 근거

- 색이 사업부와 사이드바 사업부 선택에 같은 값을 쓰게 되어 "색 = 사업부"가 한눈에 읽힌다.
- 같은 개념(사업부)이 `category`(kebab id)·`businessDivision`(API 코드)·`property`(색)
  세 갈래로 흩어져 있던 것을 하나로 합쳐 매핑 상수(`BUSINESS_DIVISION_TO_CATEGORY`)가 필요 없어졌다.
- 트레이드오프: 백엔드 응답 스펙이 아직 확정 전이라 `relationType` → `businessDivision`
  교체는 가정이다. 확인된 코드는 `LIVING`뿐이라 나머지 코드가 `BusinessDivision` 값과
  다르면 매핑을 추가해야 한다.

## 버린 대안

- **시드풀 화면만 사업부로 바꾸고 홈 대시보드는 `relationType` 유지** — 두 개념이
  공존해 타입이 두 갈래로 남는다. 프론트 전체를 한 번에 치환했다.
- **연관성 필터를 남기고 색만 사업부로** — 색이 필터 칩과 대응하지 않게 되어 필터의
  의미가 없어진다. 필터도 함께 폐지했다.

## 영향

- 블록·배지·카드의 색은 `src/constants/businessDivisionStyle.ts`의
  `BUSINESS_DIVISION_STYLE`이 단일 출처다. 새 화면에서 색이 필요하면 여기서 가져온다.
- 연관성 분류를 다시 도입하려면 이 결정을 뒤집는 새 기록을 만든다(기존 파일은 고치지 않는다).
- 관련 문서: [plan_spec.md](../plan_spec.md) §2·§7.1·§7.3,
  [seed_pool_business_view.md](seed_pool_business_view.md)(연관성 필터와 동작을 비교하던 당시 근거)
