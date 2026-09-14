# 사업부 하위 품목 필터를 유지하면 안 되나

> 작성일: 2026-09-14

## 맥락

[seed_pool_business_view.md](seed_pool_business_view.md)에서 "사업부 뷰 내 하위 품목을
여러 개 선택해 그 자리에서 숨기는" 필터를 확정했었다(plan_spec.md §7.3·§7.7).
이후 시드풀 사이드바(`SideFilter`) 디자인이 개편되면서 사업부 목록에서 하위 카테고리
UI 자체가 사라졌고, 대신 사업부/메가트렌드 탭이 추가됐다. 하위 카테고리 데이터
(`SEED_POOL_CATEGORIES[].children`)가 없어지는 이상 그 위에 얹혀 있던 하위 품목
필터·`BusinessView.visibleProducts`/`visibleCount`도 성립하지 않는다.

## 결정

**하위 품목 필터 개념을 완전히 폐기한다.** `SeedPoolCategory`는 `{id, label}`만 남고,
`resolveBusinessView`는 사업부 단위 seeds만 돌려준다. 사업부 뷰 프레임 칩은
`사업부명 · N개`만 표시하고(선택 품목 나열 제거), `TrendMap`/`BusinessFrame`의
`visibleProducts`/`products` prop 자체는 범용 기능이라 남겨두되 이번 개편 이후로는
호출부(`SeedPoolPage`)가 채워 넣지 않는다.

## 근거

- 하위 카테고리 데이터가 사라지면 필터링할 대상 자체가 없다 — 죽은 코드로 남기지 않는다.
- `TrendMap`/`BusinessFrame`은 품목 숨김을 UI 컴포넌트 레벨에서 그대로 지원할 수 있어
  나중에 다른 형태(예: 메가트렌드 기반 필터)로 다시 필요해지면 프레임워크를 재사용할
  수 있다. 컴포넌트 자체를 걷어내지 않은 이유.

## 버린 대안

- **하위 카테고리 데이터만 비우고(children: []) 필터 로직은 유지**: 도달 불가능한
  코드가 계속 남고, `visibleProducts`가 항상 `null`인 채로 유지보수 부담만 생김.

## 영향

- `src/constants/seedPoolCategories.ts` — `SeedPoolCategory.children` 필드 제거.
- `src/widgets/seed-pool/helpers.ts` — `BusinessView`에서 `visibleProducts`/`visibleCount` 제거.
- `src/widgets/seed-pool/SideFilter.tsx` — 사업부 목록 평면화, 사업부/메가트렌드 탭 추가.
- `src/mocks/seedPoolSeeds.ts` — 하위 품목 기반 product 순환 배정 로직 제거.
- plan_spec.md §7.3(필터 동작 표), §7.7(사업부 뷰), §10 갱신.
- [seed_pool_business_view.md](seed_pool_business_view.md)의 "하위 품목 필터는
  재배치하지 않는다" 부분을 대체한다(단일 선택·비용함수·페이드 전환 등 나머지 결정은
  그대로 유효).
