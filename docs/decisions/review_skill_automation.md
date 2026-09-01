# 리뷰 스킬 자동 실행을 GitHub Actions가 아닌 하네스 훅으로 구현

> 작성일: 2026-08-28

## 맥락

`/test`, `/e2e`, `/security-review`, `/quality-review`를 상황마다 손으로 입력하다 보니 깜빡하고 건너뛰는 일이 생겼다. 자동 실행 지점으로 GitHub Actions와 하네스 훅 두 가지를 검토했다.

조사 중 두 가지가 드러났다.

- 네 스킬은 이미 모델 호출 가능한 상태였다. frontmatter 기본값이 사용자·Claude 둘 다 호출 가능이고, `disable-model-invocation: true`가 있어야만 사용자 전용이 된다. 안 불린 이유는 `description`이 "무엇을 하는가"만 쓰고 발동 조건을 안 썼기 때문이다.
- 기존 `stop-test-lint-reminder.mjs`는 작동한 적이 없었다. `stdout` + `exit 0`이었는데, **Stop 이벤트의 exit 0 stdout은 debug log로만 간다.** 컨텍스트에 들어가는 건 `UserPromptSubmit`·`UserPromptExpansion`·`SessionStart` 뿐이다.

## 결정

**하네스 훅**으로 구현한다. Stop 훅이 `exit 2`로 리뷰 스킬 실행을 지시하고, PreToolUse 훅이 `/quality-review` 없는 PR 작성을 차단한다. GitHub Actions는 이 용도로 쓰지 않는다.

`/e2e`는 자동화 대상에서 제외한다.

## 근거

- **네 스킬 모두 LLM 산출물이다.** `/test`·`/e2e`는 테스트 파일을 *저작*하고, 저작은 코드 맥락이 살아있는 세션 안에서 해야 의미가 있다. CI에서 나온 테스트 코드는 결국 사람이 다시 세션으로 가져와야 한다.
- **`/test`·`/e2e`는 `AskUserQuestion`으로 사용자 승인을 받는다.** 무인 CI에서는 실행 자체가 불가능하고, 돌리려면 스킬을 다시 써야 한다.
- `/security-review`·`/quality-review`는 판단을 출력한다. PR이 만들어진 뒤 받는 판단보다 PR 직전에 받아 바로 고치는 판단이 싸다.
- **감수하는 트레이드오프:** 훅은 내 머신의 Claude Code 세션에서만 발동한다. VS Code에서 직접 편집하거나 GitHub 웹 UI로 PR을 만들면 우회된다. 강제력 있는 관문이 아니다.

## 버린 대안

- **GitHub Actions에서 Claude 호출 (claude-code-action)** — 위 이유로 `/test`·`/e2e`가 애초에 안 돌고, 비용 대비 이득이 적다. 다만 **LLM 없는 결정론적 안전망**(`pnpm test && pnpm lint && pnpm build`)으로서의 Actions는 훅과 역할이 겹치지 않으므로 후속 과제로 남긴다.
- **`description` 재작성만** — 가장 싸지만 발동이 확률적이라 "깜빡함" 문제가 확률적으로만 개선된다. 훅의 백업 경로로만 채택했다.
- **PostToolUse(Write|Edit)로 `/test` 발동** — 여러 파일을 고치는 중간에 발동한다. 작업 단위가 완결되는 지점은 Stop이다.
- **`check-cli-security.mjs`에 PR 게이트 추가** — 그 파일은 헤더 주석에 "보안 차단 규칙의 단일 소스"로 명시돼 있다. 워크플로 게이팅은 관심사가 달라 `pre-pr-gate.mjs`로 분리했다.

## 영향

발동 지점:

| 스킬               | 지점       | 조건                                                                 | 해제                         |
| ------------------ | ---------- | -------------------------------------------------------------------- | ---------------------------- |
| `/test`            | Stop       | `src/{components,widgets,hooks,utils}/` 변경 + 대응 테스트 파일 부재 | 테스트 파일 생성 시 자기해소 |
| `/security-review` | Stop       | `src/api/`·`auth`·`.env*` 변경                                       | 스킬 실행 기록 시            |
| `/quality-review`  | PreToolUse | `gh pr create` 또는 `Skill(pr)`                                      | 스킬 실행 기록 시            |
| `/e2e`             | 없음       | —                                                                    | —                            |

- **상태는 기존 세션 로그를 재사용한다.** `.dev/session-logs/<branch>/<date>_<sid8>.jsonl`에 `type:"skill"`(실행한 스킬)과 `type:"gate"`(발동한 게이트)를 추가로 기록한다. `session-state.mjs`가 공용 조회 헬퍼다.
- **경로 규칙 결합 주의** — `log-tool.mjs`(쓰기)와 `session-state.mjs`(읽기)의 로그 경로 규칙은 반드시 같아야 한다. 한쪽만 바꾸면 게이트가 빈 로그를 읽고 조용히 통과한다.
- **무한루프 백스톱이 필수다.** Stop 훅의 `exit 2`는 턴을 이어붙이므로, 발동 시 gate 마커를 남겨 세션당 kind별 1회만 발동시킨다. Claude가 지시를 무시해도 반복되지 않는다. 대가로 긴 세션에서 나중에 추가된 변경은 놓친다.
- 새 프로젝트로 포팅할 때 `stop-review-gate.mjs`의 `SECURITY_PATTERN`·`TEST_TARGET_PATTERN` 두 상수를 프로젝트 구조에 맞게 수정해야 한다. 현재 값은 React/Vite 기준이다.

관련: [../../.claude/hooks/stop-review-gate.mjs](../../.claude/hooks/stop-review-gate.mjs), [../../.claude/hooks/pre-pr-gate.mjs](../../.claude/hooks/pre-pr-gate.mjs), [../../.claude/hooks/session-state.mjs](../../.claude/hooks/session-state.mjs)
