# 자동 로그인 미체크 시 토큰을 localStorage 대신 sessionStorage에 두면 안 되나

> 작성일: 2026-09-15

## 맥락

`useAuthStore`(zustand persist)는 원래 자동 로그인 미체크 시 `partialize`로 accessToken/refreshToken/user를 전부 `null`로 덮어써 저장소에 아무것도 남기지 않는 방식이었다("탭 종료 시 소멸" 의도). 그런데 실제로는 이 방식이 **새로고침만 해도** 세션을 통째로 날려버려서, 로그인된 상태에서 `/login`으로 이동을 시도하면 라우트 가드가 미인증으로 오판하거나, 로그아웃 요청이 이상하게 실패하는 버그로 이어졌다.

## 결정

자동 로그인 체크 시 `localStorage`(브라우저 재시작에도 유지), 미체크 시 `sessionStorage`(새로고침엔 유지, 탭 종료 시 소멸)에 저장한다. `zustand/persist`의 `storage` 옵션에 `getItem`/`setItem`/`removeItem`을 직접 구현한 커스텀 스토리지로 분기한다.

## 근거

- sessionStorage는 브라우저 표준 동작상 "새로고침엔 유지, 탭 종료 시 소멸"을 제공해, 원래 authStore.ts 주석이 의도했던 동작과 정확히 일치한다.
- `persist`의 `rehydrate()`가 비동기라, 라우터 `beforeLoad`가 먼저 실행되면 `accessToken`이 일시적으로 `null`로 보이는 문제가 별도로 있었다 — `main.tsx`에서 렌더링 전에 `useAuthStore.persist.rehydrate()`를 기다리도록 함께 고쳤다(`skipHydration: true` + `main.tsx`).

## 버린 대안

- **완전히 메모리에만 두기(현 구현의 구 버전)**: 새로고침 시 세션이 사라지는 게 이번에 고친 버그의 원인이라 기각.
- **`sessionStorage.getItem(name) ?? localStorage.getItem(name)`가 아니라 반대 순서로 구현**: 1차 구현에서 이 실수를 했다 — 다른 탭이 쓴 `localStorage`가 우선 읽혀서, 탭 A(자동 로그인 미체크)가 새로고침되면 탭 B(자동 로그인)의 계정으로 조용히 전환되는 세션 혼동 버그가 있었다. `/security-review`로 발견해 즉시 고쳤다.

## 영향

- 앞으로 `useAuthStore`의 저장소 로직을 건드릴 때는 "이 탭이 쓴 값이 이 탭의 진짜 세션"이라는 원칙(sessionStorage 우선 조회)을 유지할 것.
- `.claude/rules/security.md`의 "인증 토큰" 절, [docs/plan_spec.md §4](../plan_spec.md)를 이 결정에 맞게 갱신함.
- **알려진 한계(미해결)**: sessionStorage도 브라우저의 세션 복원·탭 복제 기능으로 인해 "탭 종료 시 완전 소멸"을 100% 보장하지 못한다. 또한 한 탭에서 로그아웃해도 다른 탭에는 전파되지 않아, 그 탭에서 토큰이 갱신되면 로그아웃된 세션이 되살아날 수 있다(`storage` 이벤트 미구독). 둘 다 클라이언트 저장소 전략만으로는 근본 해결이 안 되고, 서버 측 refreshToken 무효화가 선행돼야 한다 — 실계정·실데이터를 다루게 되면 최우선으로 재검토할 것.
