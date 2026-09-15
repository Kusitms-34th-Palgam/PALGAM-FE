# vercel.json CSP connect-src를 아직 백엔드 origin으로 좁히지 않음

> 작성일: 2026-09-15

## 맥락

CodeRabbit이 PR 리뷰에서 vercel.json의 CSP `connect-src 'self'`를 지적했다. `VITE_API_BASE_URL`이 프론트 배포 origin과 다른 별도 백엔드 origin을 가리키게 되면, 로그인·로그아웃·토큰 재발급 요청이 브라우저 CSP에 의해 차단된다. plan_spec.md(§인증, §환경변수)에 따르면 백엔드는 별도 서비스이고 API 계약이 아직 협의 전이라, VITE_API_BASE_URL이 별도 origin이 될 것은 거의 확실하다.

## 결정

지금은 vercel.json을 수정하지 않는다. 실제 백엔드 배포 origin이 확정되면 그 HTTPS origin을 `connect-src`에 추가한다 (와일드카드 금지).

## 근거

- 백엔드가 아직 배포되지 않아 실제 origin 값을 모른다 (2026-09-15 기준, 사용자 확인).
- 모르는 값을 임의로 채우면 나중에 실제 값과 안 맞을 때 오히려 놓치기 쉽다.

## 버린 대안

- 임시 placeholder origin을 넣어둔다 — 실제 값 확정 후 빠뜨리고 안 바꿀 위험이 더 크다고 판단해 기각.
- `connect-src`를 와일드카드로 완화한다 — 보안 지침(CLAUDE.md 영구 금지)에 위배되어 기각.

## 영향

- 백엔드 배포 origin이 확정되는 시점에 vercel.json의 `connect-src 'self'`를 `connect-src 'self' https://<확정된-origin>`으로 수정할 것.
- 이 결정을 잊지 않도록 백엔드 API 계약/배포 관련 후속 작업 시 이 문서를 먼저 확인.
