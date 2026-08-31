---
description: 배포 관련 주의사항 (vite.config·vercel 설정 변경 시 필독)
paths:
  - 'vite.config.*'
  - 'package.json'
  - 'vercel.json'
  - '.github/workflows/**'
---

# Deploy

## 배포 직전 체크리스트

<!--
  아래는 이전 프로젝트(LogLife, Next.js 기준)에서 유효했던 체크리스트 예시 — Vite/React 스택에 맞게 재검토 후 새로 작성.

  - 외부 API key 사용 시 quota 하드 캡 / referrer 제한
  - API 서버(별도 백엔드) rate limiting, 인증 검증
  - Vercel 사용량 알림 설정
  - 외부 서비스(DB 등) health check
  - `.env`의 API key가 클라이언트 번들에 노출되지 않는지 확인 (`VITE_` 접두사 없는지)
-->

- `<여기에 채우기>`

## 빌드 주의

<!--
  Vite 빌드 특성에 맞게 채우기. 예:

  - Node 버전 고정 (Vercel 빌드 노드 버전 확인)
  - 빌드 산출물 경로(`dist/`), Vercel 프로젝트의 Output Directory 설정 확인
  - 환경변수 주입 방식 (Vercel 프로젝트 설정 vs `.env`)
-->

- `<여기에 채우기>`

## 참고

- `<여기에 이 프로젝트의 관련 문서 링크를 채우기>`
