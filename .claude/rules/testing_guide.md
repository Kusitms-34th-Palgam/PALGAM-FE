---
description: 테스트 작성 규칙 (단위·E2E·Storybook)
paths:
  - 'src/**/*.test.ts'
  - 'src/**/*.test.tsx'
  - 'src/**/__tests__/**'
  - 'tests/**'
  - '**/*.stories.tsx'
  - 'vitest.config.*'
  - 'playwright.config.*'
---

# Testing Guide

## 스택

<!--
  이 섹션은 프로젝트마다 다릅니다. 새 프로젝트에서 실제 쓰는 테스트 스택으로 새로 작성하세요.
  (LogLife 예시)

  - Vitest — 단위 / 컴포넌트 테스트. `vitest.config.ts`에서 `unit` / `storybook` 프로젝트 분리.
  - MSW — API 모킹 전용. fetch / Prisma를 직접 mock 하지 말 것.
  - Playwright — E2E 전용. Vitest로 E2E 작성 금지.
  - Storybook 10 — 컴포넌트 카탈로그 (story 자체가 시각 회귀 테스트).
-->

- `<여기에 채우기>`

## 작성 규칙

<!--
  (LogLife 예시)

  - 테스트 파일 위치 원칙: `__tests__/` 폴더는 항상 대상 파일과 같은 폴더 내에 위치
    - 컴포넌트 테스트: `_components/__tests__/` (예: `main/_components/__tests__/MyCard.test.tsx`)
    - lib 함수 테스트: `src/lib/{카테고리}/__tests__/` (예: `src/lib/bucketList/__tests__/bucketStatus.test.ts`)
    - E2E 시나리오: `tests/e2e/specs/`
    - E2E 인프라(globalSetup/Teardown/auth): `tests/e2e/setup/`
  - Server Action 단위 테스트는 직접 import 호출 (HTTP 라운드트립 X).
  - MSW handler는 `tests/msw/handlers/`에 도메인별로 분리.
  - 외부 API(Google Places 등)는 반드시 MSW로 mocking — 실제 호출 금지(비용 0원 원칙).
-->

- `<여기에 채우기>`

## 금지

<!--
  아래는 LogLife에서 유효했던 금지 목록 예시 — 프로젝트 스택에 맞게 재검토 후 새로 작성.

  - DB / Prisma mocking 금지. SQLite in-memory or 테스트 전용 schema 사용.
  - Date/Math.random 직접 사용 금지 — vi.useFakeTimers() / 시드 고정.
  - 테스트 안에서 console.log 잔존 금지.
-->

- `<여기에 채우기>`

## 참고

- 기술 스택(테스트 도구 포함) → [CLAUDE.md](../../CLAUDE.md)의 「기술 스택」 표
- 테스트 대상의 도메인·사양 → [docs/plan_spec.md](../../docs/plan_spec.md) (§10에 네이밍·co-location 규칙)
- 테스트 미작성 항목 → Notion BranchLog (브랜치별 작업 기록)
