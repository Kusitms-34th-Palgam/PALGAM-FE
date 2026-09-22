import { useEffect, useRef } from 'react';

const STUCK_LOADING_TIMEOUT_MS = 10_000;

export function useStuckLoadingAlert(
  isLoading: boolean,
  pendingLabels: Record<string, boolean>
) {
  const labelsRef = useRef(pendingLabels);
  const alertedRef = useRef(false);

  useEffect(() => {
    labelsRef.current = pendingLabels;
  });

  useEffect(() => {
    if (!isLoading) {
      alertedRef.current = false;
      return;
    }

    const timer = setTimeout(() => {
      if (alertedRef.current) return;
      alertedRef.current = true;

      const stuckLabels = Object.entries(labelsRef.current)
        .filter(([, pending]) => pending)
        .map(([label]) => label);

      alert(
        `다음 데이터를 불러오지 못하고 있습니다: ${stuckLabels.join(', ')}`
      );
      window.location.reload();
    }, STUCK_LOADING_TIMEOUT_MS);

    return () => clearTimeout(timer);
  }, [isLoading]);
}
