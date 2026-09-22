import { useCallback, useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

type UseDeferredDeleteOptions = {
  isOpen: boolean;
  deleteItem: (id: number) => Promise<unknown>;
  queryKey: readonly unknown[];
};

// 삭제를 화면에서만 먼저 숨겨 두었다가, 관련 UI가 닫히거나 컴포넌트가 언마운트(SPA 내 페이지 이동)될 때 병렬로 서버에 보낸다.
// 한계: 탭 닫기·새로고침에서는 언마운트 cleanup이 실행되지 않아 아직 보내지 않은 삭제는 유실되고 항목이 되살아난다.
export const useDeferredDelete = ({
  isOpen,
  deleteItem,
  queryKey,
}: UseDeferredDeleteOptions) => {
  const queryClient = useQueryClient();
  const [pendingIds, setPendingIds] = useState<Set<number>>(new Set());
  // 이미 전송 중인 id를 닫힘·언마운트가 겹쳐 다시 보내지 않게 한다
  const inFlightIds = useRef(new Set<number>());

  const flush = () => {
    const ids = [...pendingIds].filter((id) => !inFlightIds.current.has(id));
    if (ids.length === 0) return;
    ids.forEach((id) => inFlightIds.current.add(id));
    // 전부 끝난 뒤 목록을 한 번만 재조회한다. 재조회가 끝난 다음에 숨김을 풀어야 지운 항목이 잠깐 되살아나지 않는다.
    // 실패한 건은 숨김이 풀리며 서버 목록에서 다시 보인다
    Promise.allSettled(ids.map((id) => deleteItem(id)))
      .then((results) => {
        if (results.some((result) => result.status === 'fulfilled')) {
          return queryClient.invalidateQueries({ queryKey });
        }
      })
      .finally(() => {
        ids.forEach((id) => inFlightIds.current.delete(id));
        setPendingIds(
          (prev) => new Set([...prev].filter((id) => !ids.includes(id)))
        );
      });
  };

  // 언마운트 시점에도 최신 pendingIds로 보내려고 매 렌더 최신 flush를 ref에 담는다
  const flushRef = useRef(flush);
  useEffect(() => {
    flushRef.current = flush;
  });

  useEffect(() => {
    if (!isOpen) flushRef.current();
  }, [isOpen, pendingIds]);

  useEffect(() => () => flushRef.current(), []);

  const markDeleted = useCallback(
    (id: number) => setPendingIds((prev) => new Set(prev).add(id)),
    []
  );

  // 아직 보내기 전이면 삭제 표시만 취소한다 — 서버 호출이 없다
  const unmarkDeleted = useCallback(
    (id: number) =>
      setPendingIds((prev) => new Set([...prev].filter((v) => v !== id))),
    []
  );

  return { pendingIds, markDeleted, unmarkDeleted };
};
