import { renderHook } from '@testing-library/react';
import { useStuckLoadingAlert } from '@/hooks/useStuckLoadingAlert';

describe('useStuckLoadingAlert', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(window, 'alert').mockImplementation(() => {});
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: { ...window.location, reload: vi.fn() },
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('10초 이전에 isLoading이 false가 되면 alert가 호출되지 않는다', () => {
    const { rerender } = renderHook(
      ({ isLoading }) =>
        useStuckLoadingAlert(isLoading, { a: isLoading, b: false }),
      { initialProps: { isLoading: true } }
    );

    rerender({ isLoading: false });
    vi.advanceTimersByTime(10_000);

    expect(window.alert).not.toHaveBeenCalled();
    expect(window.location.reload).not.toHaveBeenCalled();
  });

  it('isLoading이 10초 이상 유지되면 pending인 라벨만 포함해 alert 후 reload한다', () => {
    renderHook(() =>
      useStuckLoadingAlert(true, { 대기중: true, 완료됨: false })
    );

    vi.advanceTimersByTime(10_000);

    expect(window.alert).toHaveBeenCalledTimes(1);
    expect(window.alert).toHaveBeenCalledWith(
      expect.stringContaining('대기중')
    );
    expect(window.alert).not.toHaveBeenCalledWith(
      expect.stringContaining('완료됨')
    );
    expect(window.location.reload).toHaveBeenCalledTimes(1);
  });

  it('alert가 이미 떴으면 이후 재렌더에도 alert가 중복 호출되지 않는다', () => {
    const { rerender } = renderHook(
      ({ pending }: { pending: boolean }) =>
        useStuckLoadingAlert(true, { a: pending }),
      { initialProps: { pending: true } }
    );

    vi.advanceTimersByTime(10_000);
    expect(window.alert).toHaveBeenCalledTimes(1);

    rerender({ pending: false });
    vi.advanceTimersByTime(10_000);

    expect(window.alert).toHaveBeenCalledTimes(1);
  });
});
