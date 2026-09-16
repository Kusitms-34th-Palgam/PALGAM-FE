import { http, HttpResponse } from 'msw';
import type { HttpHandler } from 'msw';
import type { User } from '@/types/user';

// 시연용 테스트 계정 — 백엔드 미완성 구간을 API 문서 기준 요청/응답 형태로 목킹
const TEST_PASSWORD = 'palgam1234!';

export const MOCK_USER: User = {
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

  http.get('*/dashboard/summary', () =>
    HttpResponse.json({
      success: true,
      data: {
        // 성(이름 첫 글자)을 뗀 이름만 화면에 노출한다
        userName: MOCK_USER.name.slice(1),
        newSeedCountSinceLastVisit: 6,
        weeklyTrendSummary:
          '이번 주에는 소형·개인화 가전 관련 신호가 크게 증가했습니다. 특히 신발관리, 소형 식기세척, 반려동물 위생 영역에서 신규 Signal이 다수 포착되었습니다. 리빙솔루션사업부와 연결되는 고득점 Signal 8개가 새롭게 등장했습니다.',
        newSignalCount: 32,
        newSignalWeekOverWeekChange: 2,
        risingSignalCount: 32,
        risingSignalWeekOverWeekChange: 2,
        highScoreSignalCount: 32,
        highScoreSignalWeekOverWeekChange: -1,
        scoreDistribution: [
          { level: 1, count: 30 },
          { level: 2, count: 30 },
          { level: 3, count: 30 },
          { level: 4, count: 30 },
          { level: 5, count: 30 },
        ],
      },
    })
  ),

  http.get('*/dashboard/top-signals', ({ request }) => {
    const businessScope = new URL(request.url).searchParams.get(
      'businessScope'
    );

    if (businessScope === 'ALL') {
      return HttpResponse.json({
        success: true,
        data: {
          items: [
            {
              rank: 1,
              id: 201,
              title: '1인 가구 소형 식기세척기',
              relationType: 'INNOVATION',
              overallScore: 94,
              scoreChange: 3,
            },
            {
              rank: 2,
              id: 202,
              title: '신발 전용 관리 가전',
              relationType: 'FUTURE',
              overallScore: 89,
              scoreChange: -1,
            },
            {
              rank: 3,
              id: 203,
              title: '반려동물 털 전용 캡슐 청소기',
              relationType: 'STABLE',
              overallScore: 85,
              scoreChange: 1,
            },
            {
              rank: 4,
              id: 204,
              title: '휴대용 소형 공기청정기',
              relationType: 'EXPANSION',
              overallScore: 68,
              scoreChange: 0,
            },
          ],
        },
      });
    }

    return HttpResponse.json({
      success: true,
      data: {
        items: [
          {
            rank: 1,
            id: 101,
            title: '반려동물 털 전용 캡슐 청소기',
            relationType: 'FUTURE',
            overallScore: 96,
            scoreChange: 2,
          },
          {
            rank: 2,
            id: 102,
            title: '반려동물 털 전용 캡슐 청소기',
            relationType: 'STABLE',
            overallScore: 93,
            scoreChange: 2,
          },
          {
            rank: 3,
            id: 103,
            title: '반려동물 털 전용 캡슐 청소기',
            relationType: 'FUTURE',
            overallScore: 72,
            scoreChange: 2,
          },
          {
            rank: 4,
            id: 104,
            title: '반려동물 털 전용 캡슐 청소기',
            relationType: 'STABLE',
            overallScore: 61,
            scoreChange: 2,
          },
        ],
      },
    });
  }),

  http.get('*/dashboard/rankings', ({ request }) => {
    const type = new URL(request.url).searchParams.get('type');

    if (type === 'KEYWORD') {
      return HttpResponse.json({
        success: true,
        data: {
          items: [
            { rank: 1, name: '반려동물', count: 88 },
            { rank: 2, name: '신발관리', count: 79 },
            { rank: 3, name: '소형가전', count: 70 },
            { rank: 4, name: '위생', count: 61 },
            { rank: 5, name: '제습', count: 52 },
            { rank: 6, name: '1인가구', count: 43 },
            { rank: 7, name: '친환경', count: 34 },
            { rank: 8, name: '홈오피스', count: 25 },
          ],
        },
      });
    }

    return HttpResponse.json({
      success: true,
      data: {
        items: [
          { rank: 1, name: '건조기', count: 92 },
          { rank: 2, name: '스타일러', count: 84 },
          { rank: 3, name: '식기세척기', count: 76 },
          { rank: 4, name: '냉장고', count: 65 },
          { rank: 5, name: '로봇청소기', count: 54 },
          { rank: 6, name: '식물재배기', count: 43 },
          { rank: 7, name: '음식물처리기', count: 31 },
          { rank: 8, name: '공기청정기', count: 20 },
        ],
      },
    });
  }),
];
