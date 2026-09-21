import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useComments } from '@/hooks/queries/comment/useComments';
import { server } from '@/mocks/server';
import type {
  CommentListParams,
  CommentListResponse,
} from '@/types/comments/comments';

const MOCK_COMMENTS: CommentListResponse['data'] = {
  items: [
    {
      id: 1,
      blockId: 101,
      blockTitle: '블록 제목1',
      authorName: '이름1',
      content: '내용1',
      createdAt: '2026-08-27',
      isDeletable: false,
    },
    {
      id: 2,
      blockId: 101,
      blockTitle: '블록 제목1',
      authorName: '이름2',
      content: '내용2',
      createdAt: '2026-08-27',
      isDeletable: true,
    },
  ],
  totalCount: 2,
};

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

// 요청이 들어올 때마다 쿼리스트링을 기록하고 주어진 data를 돌려주는 핸들러를 등록한다
function captureCommentRequests(data: unknown = MOCK_COMMENTS) {
  const searches: string[] = [];
  server.use(
    http.get('*/comments', ({ request }) => {
      searches.push(new URL(request.url).search);
      return HttpResponse.json({ success: true, data });
    })
  );
  return searches;
}

describe('useComments', () => {
  it('초기 상태에서는 isPending이 true이고 data는 undefined다', () => {
    const { result } = renderHook(() => useComments(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);
    expect(result.current.data).toBeUndefined();
  });

  it('params 생략 시 쿼리스트링 없이 요청하고 items와 totalCount를 반환한다', async () => {
    const searches = captureCommentRequests();

    const { result } = renderHook(() => useComments(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(searches).toEqual(['']);
    expect(result.current.data).toEqual(MOCK_COMMENTS);
  });

  it('blockId를 주면 blockId 쿼리로 전달하고 응답을 반환한다', async () => {
    const searches = captureCommentRequests();

    const { result } = renderHook(() => useComments({ blockId: 101 }), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(searches).toEqual(['?blockId=101']);
    expect(result.current.data?.items).toHaveLength(2);
  });

  it('items가 비어 있으면 빈 배열과 totalCount 0을 그대로 반환한다', async () => {
    captureCommentRequests({ items: [], totalCount: 0 });

    const { result } = renderHook(() => useComments(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toEqual({ items: [], totalCount: 0 });
  });

  it('blockId가 바뀌면 새 blockId로 다시 요청하고 새 응답으로 갱신된다', async () => {
    server.use(
      http.get('*/comments', ({ request }) => {
        const blockId = new URL(request.url).searchParams.get('blockId');
        return HttpResponse.json({
          success: true,
          data: { items: [], totalCount: Number(blockId) },
        });
      })
    );

    const { result, rerender } = renderHook(
      (params: CommentListParams) => useComments(params),
      { wrapper: createWrapper(), initialProps: { blockId: 101 } }
    );

    await waitFor(() => expect(result.current.data?.totalCount).toBe(101));

    rerender({ blockId: 102 });

    await waitFor(() => expect(result.current.data?.totalCount).toBe(102));
  });

  it('서버 에러 응답 시 isError가 true가 되고 data는 undefined다', async () => {
    server.use(
      http.get('*/comments', () =>
        HttpResponse.json({ success: false }, { status: 500 })
      )
    );

    const { result } = renderHook(() => useComments(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.data).toBeUndefined();
  });
});
