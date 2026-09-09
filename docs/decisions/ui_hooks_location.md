# 서버와 무관한 React 훅은 `src/hooks/` 직속에 둔다 (잠정)

> 작성일: 2026-09-09

## 맥락

시드풀 트렌드 맵(§7.6)에 캔버스 확대/축소·팬을 담당하는 `useCanvasPanZoom` 훅을 만들었다. 서버 데이터·HTTP와 무관한 순수 UI 인터랙션 상태(transform)만 다룬다.

기존 구조([plan_spec.md §9](../plan_spec.md))에 이런 훅의 자리가 없었다.

- `hooks/`는 `queries/`·`mutations/` 두 서브폴더뿐이고 "HTTP는 반드시 api service 경유"로 서버 상태 전용
- `utils/`는 "React 상태·UI 로직 포함 금지"
- `widgets/`는 "페이지를 구성하는 큰 단위 UI" — 훅은 UI 컴포넌트가 아님
- `components/`는 재사용 UI 컴포넌트

처음엔 `widgets/seed-pool/useCanvasPanZoom.ts`로 colocation 했으나 위젯 폴더 정의와 맞지 않는다는 지적이 나왔고, 그렇다고 `useCanvasPanZoom`이 현재 시드풀에서만 쓰여 도메인색이 아예 없다고 보기도 애매하다.

## 결정 (잠정)

**서버와 무관한 React 훅은 일단 전부 `src/hooks/` 바로 아래**(`queries/`·`mutations/`와 나란히)에 둔다. 도메인색 여부는 지금 따지지 않는다. 테스트는 `src/hooks/__tests__/`.

- `useCanvasPanZoom` → `src/hooks/useCanvasPanZoom.ts`. (시드풀 전용이지만 `contentWidth/Height`만 받는 범용 pan/zoom이라 도메인 결합은 옅다.)

## 미확정 — 추후 확정

도메인색이 짙은 UI 훅이 늘어났을 때:

- `widgets/{domain}/`로 colocation 할지
- `hooks/` 안에서 `common/` vs 도메인별로 나눌지
- 아니면 지금처럼 전부 `hooks/` 평면 유지할지

사례가 몇 개 쌓이고 다른 레포 관례를 더 조사한 뒤 정한다. 그 전까지는 평면 배치를 기본으로 한다.

## 근거

- React 관례상 훅은 `hooks/`에 있는 게 탐색이 쉽다. 앞으로 UI 훅(포커스 트랩, 리사이즈 옵저버, 미디어쿼리 등)이 늘어날 정착지가 필요하다.
- 지금 사례가 하나뿐이라 "공통 vs 도메인" 분류 규칙을 미리 못박으면 근거 없는 추측이 된다. 평면 배치로 시작하고 실제 패턴이 보이면 나눈다.
- 의존성 방향(`widgets → hooks → api`)은 유지된다. UI 훅도 `widgets`·`components`를 import하지 않고, 필요한 DOM은 ref·인자로 받는다.
- 감수한 트레이드오프: `hooks/`의 의미가 "서버 상태 전용"에서 "서버 상태 + UI 훅"으로 넓어진다. 서브폴더(`queries/`·`mutations/`)로 서버 훅은 분리돼 있어 혼동은 적다.

## 버린 대안

- **`widgets/seed-pool/`에 colocation 유지**: 위젯은 "큰 단위 UI" 정의라 훅 파일이 카테고리 불일치.
- **`TrendMap.tsx`에 인라인**: ~90줄(네이티브 리스너·cleanup·fit 로직)이라 컴포넌트가 style guide의 함수 길이(JSX 60줄)를 초과하고 "렌더 + 인터랙션 배선" 두 책임이 섞인다. 기존 `useCanvasPanZoom.test.tsx`(8케이스) 유지도 어려워진다.
- **`utils/`**: "React 상태·UI 로직 포함 금지" 명시라 불가.
- **`src/hooks/common/` 등 서브폴더 즉시 신설**: 훅 하나에 분류 체계는 과함. 「미확정」으로 미룬다.

## 영향

- 현재 기준: 서버 무관 React 훅 = `src/hooks/` 직속, 도메인 훅도 일단 여기.
- `.claude/rules/code_style.md`「파일·폴더 구조」·[plan_spec.md §9](../plan_spec.md) 계층 표에 `hooks/` 직속 항목 추가 (공통/도메인 분리는 [미정] 표기).
- 분류 규칙이 확정되면 이 파일과 위 두 문서를 갱신한다.
