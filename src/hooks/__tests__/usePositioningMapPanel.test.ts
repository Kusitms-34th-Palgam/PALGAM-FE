import { act, renderHook } from '@testing-library/react';
import { usePositioningMapPanel } from '@/hooks/usePositioningMapPanel';

describe('usePositioningMapPanel', () => {
  it('초기 선택은 비어 있다', () => {
    const { result } = renderHook(() => usePositioningMapPanel(false));

    expect(result.current.selectedBlockIds.size).toBe(0);
  });

  it('startSelecting() 호출 시 bottomBarRef.current.startSelection이 호출된다', () => {
    const { result } = renderHook(() => usePositioningMapPanel(true));
    const startSelection = vi.fn();
    result.current.bottomBarRef.current = {
      startSelection,
      backToView: vi.fn(),
      backToSelection: vi.fn(),
    };

    act(() => result.current.startSelecting());

    expect(startSelection).toHaveBeenCalledTimes(1);
  });

  it('close() 호출 시 bottomBarRef.current.backToView가 호출된다', () => {
    const { result } = renderHook(() => usePositioningMapPanel(true));
    const backToView = vi.fn();
    result.current.bottomBarRef.current = {
      startSelection: vi.fn(),
      backToView,
      backToSelection: vi.fn(),
    };

    act(() => result.current.close());

    expect(backToView).toHaveBeenCalledTimes(1);
  });

  it('backToSelection() 호출 시 bottomBarRef.current.backToSelection이 호출된다', () => {
    const { result } = renderHook(() => usePositioningMapPanel(true));
    const backToSelection = vi.fn();
    result.current.bottomBarRef.current = {
      startSelection: vi.fn(),
      backToView: vi.fn(),
      backToSelection,
    };

    act(() => result.current.backToSelection());

    expect(backToSelection).toHaveBeenCalledTimes(1);
  });

  it('bottomBarRef.current가 null일 때 startSelecting/close/backToSelection 호출해도 에러가 발생하지 않는다', () => {
    const { result } = renderHook(() => usePositioningMapPanel(true));

    expect(() => act(() => result.current.startSelecting())).not.toThrow();
    expect(() => act(() => result.current.close())).not.toThrow();
    expect(() => act(() => result.current.backToSelection())).not.toThrow();
  });

  it('포지셔닝 맵이 닫히면(isOpen이 false가 되면) 선택한 블록이 해제된다', () => {
    const { result, rerender } = renderHook(
      ({ isOpen }) => usePositioningMapPanel(isOpen),
      { initialProps: { isOpen: true } }
    );
    act(() => result.current.toggleBlock(1));
    expect(result.current.selectedBlockIds.size).toBe(1);

    rerender({ isOpen: false });

    expect(result.current.selectedBlockIds.size).toBe(0);
  });

  it('열려 있는 동안에는 선택이 유지되고, 최대 10개까지만 선택된다', () => {
    const { result } = renderHook(() => usePositioningMapPanel(true));

    for (let i = 0; i < 12; i++) {
      act(() => result.current.toggleBlock(i));
    }

    expect(result.current.selectedBlockIds.size).toBe(10);
  });

  it('선택이 이미 비어 있으면 닫혀도 참조가 그대로 유지된다', () => {
    // 회귀 테스트: 매번 새 Set을 만들면 불필요한 리렌더가 반복된다.
    const { result, rerender } = renderHook(
      ({ isOpen }) => usePositioningMapPanel(isOpen),
      { initialProps: { isOpen: true } }
    );
    const before = result.current.selectedBlockIds;

    rerender({ isOpen: false });

    expect(result.current.selectedBlockIds).toBe(before);
  });
});
