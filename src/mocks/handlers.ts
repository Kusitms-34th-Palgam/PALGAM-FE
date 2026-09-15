import { http, HttpResponse } from 'msw';
import type { HttpHandler } from 'msw';
import type { User } from '@/types/user';

// 시연용 테스트 계정 — 백엔드 미완성 구간을 API 문서 기준 요청/응답 형태로 목킹
const TEST_PASSWORD = 'palgam1234!';

const MOCK_USER: User = {
  id: 1,
  lgUserId: 'palgam@gmail.com',
  name: '박도현',
  businessDivision: 'LIVING_SOLUTION',
};

const MOCK_ACCESS_TOKEN = 'mock-access-token';
const MOCK_REFRESH_TOKEN = 'mock-refresh-token';

// VITE_API_BASE_URL(origin)이 환경마다 달라도 항상 매칭되도록 경로만 와일드카드로 지정
export const handlers: HttpHandler[] = [
  http.post('*/auth/login', async ({ request }) => {
    const body = (await request.json()) as {
      lgUserId: string;
      password: string;
    };

    if (
      body.lgUserId !== MOCK_USER.lgUserId ||
      body.password !== TEST_PASSWORD
    ) {
      return HttpResponse.json({ success: false }, { status: 401 });
    }

    return HttpResponse.json({
      success: true,
      data: {
        accessToken: MOCK_ACCESS_TOKEN,
        refreshToken: MOCK_REFRESH_TOKEN,
        user: MOCK_USER,
      },
    });
  }),

  http.post('*/auth/logout', () => HttpResponse.json({ success: true })),

  http.post('*/auth/refresh', async ({ request }) => {
    const body = (await request.json()) as { refreshToken: string };

    if (body.refreshToken !== MOCK_REFRESH_TOKEN) {
      return HttpResponse.json({ success: false }, { status: 401 });
    }

    return HttpResponse.json({
      success: true,
      data: {
        accessToken: MOCK_ACCESS_TOKEN,
        refreshToken: MOCK_REFRESH_TOKEN,
      },
    });
  }),
];
