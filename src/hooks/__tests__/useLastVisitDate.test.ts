import { renderHook } from '@testing-library/react';
import { useLastVisitDate } from '@/hooks/useLastVisitDate';

const LAST_VISIT_DATE_KEY = 'lastVisitDate';
const TODAY = '2026-09-16';

describe('useLastVisitDate', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    vi.setSystemTime(new Date(`${TODAY}T00:00:00`));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('localStorage에 저장된 값이 없으면 오늘 날짜를 반환한다', () => {
    const { result } = renderHook(() => useLastVisitDate());

    expect(result.current).toBe(TODAY);
  });

  it('localStorage에 이전 방문 날짜가 저장되어 있으면 그 값을 그대로 반환한다', () => {
    localStorage.setItem(LAST_VISIT_DATE_KEY, '2026-09-01');

    const { result } = renderHook(() => useLastVisitDate());

    expect(result.current).toBe('2026-09-01');
  });

  it('렌더 후 localStorage가 오늘 날짜로 갱신되어 다음 방문을 위해 저장된다', () => {
    localStorage.setItem(LAST_VISIT_DATE_KEY, '2026-09-01');

    renderHook(() => useLastVisitDate());

    expect(localStorage.getItem(LAST_VISIT_DATE_KEY)).toBe(TODAY);
  });

  it('이미 오늘 날짜가 저장되어 있어도 오늘 날짜를 그대로 반환한다', () => {
    localStorage.setItem(LAST_VISIT_DATE_KEY, TODAY);

    const { result } = renderHook(() => useLastVisitDate());

    expect(result.current).toBe(TODAY);
  });
});
