import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useCreateComment } from '@/hooks/mutations/comment/useCreateComment';
import { useComments } from '@/hooks/queries/comment/useComments';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

// POST 바디와 GET 횟수를 기록한다. status가 500이면 POST를 실패시킨다
function recordRequests(status: 200 | 500 = 200) {
  const requests = { gets: 0, posts: [] as unknown[] };
  server.use(
    http.get('*/comments', () => {
      requests.gets += 1;
      return HttpResponse.json({
        success: true,
        data: { items: [], totalCount: 0 },
      });
    }),
    http.post('*/comments', async ({ request }) => {
      requests.posts.push(await request.json());
      return status === 200
        ? HttpResponse.json({ success: true, data: { id: 13 } })
        : HttpResponse.json({ success: false }, { status });
    })
  );
  return requests;
}

// 재조회 횟수를 셀 수 있게 활성 쿼리(useComments)를 함께 마운트한다
async function renderCreate() {
  const rendered = renderHook(
    () => ({ comments: useComments(), create: useCreateComment() }),
    { wrapper: createWrapper() }
  );
  await waitFor(() =>
    expect(rendered.result.current.comments.isSuccess).toBe(true)
  );
  return rendered;
}

describe('useCreateComment', () => {
  it('mutate하면 POST /comments로 blockId와 content를 보내고 성공 시 생성된 코멘트 id를 반환한다', async () => {
    const requests = recordRequests();
    const { result } = await renderCreate();

    act(() =>
      result.current.create.mutate({ blockId: 101, content: '내용내용' })
    );

    await waitFor(() => expect(result.current.create.isSuccess).toBe(true));
    expect(requests.posts).toEqual([{ blockId: 101, content: '내용내용' }]);
    expect(result.current.create.data).toEqual({ id: 13 });
  });

  it('성공하면 코멘트 목록을 1회 재조회한다', async () => {
    const requests = recordRequests();
    const { result } = await renderCreate();

    act(() =>
      result.current.create.mutate({ blockId: 101, content: '내용내용' })
    );

    // 최초 조회 1회 + 작성 후 재조회 1회
    await waitFor(() => expect(requests.gets).toBe(2));
  });

  it('서버 에러 시 isError가 되고 목록을 재조회하지 않는다', async () => {
    const requests = recordRequests(500);
    const { result } = await renderCreate();

    act(() =>
      result.current.create.mutate({ blockId: 101, content: '내용내용' })
    );

    await waitFor(() => expect(result.current.create.isError).toBe(true));
    expect(requests.gets).toBe(1);
  });
});
