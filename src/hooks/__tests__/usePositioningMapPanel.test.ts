import { act, renderHook } from '@testing-library/react';
import { usePositioningMapPanel } from '@/hooks/usePositioningMapPanel';

describe('usePositioningMapPanel', () => {
  it('초기 상태는 isOpen=false, activeTab="positioningMap"이다', () => {
    const { result } = renderHook(() => usePositioningMapPanel());

    expect(result.current.isOpen).toBe(false);
    expect(result.current.activeTab).toBe('positioningMap');
  });

  it("onModeChange('view') 호출 시 isOpen은 false로 유지된다", () => {
    const { result } = renderHook(() => usePositioningMapPanel());

    act(() => result.current.onModeChange('view'));

    expect(result.current.isOpen).toBe(false);
  });

  it("onModeChange('selection') 호출 시 isOpen이 true로 바뀐다", () => {
    const { result } = renderHook(() => usePositioningMapPanel());

    act(() => result.current.onModeChange('selection'));

    expect(result.current.isOpen).toBe(true);
  });

  it("onTabChange('savedMap') 호출 시 activeTab이 'savedMap'으로 바뀐다", () => {
    const { result } = renderHook(() => usePositioningMapPanel());

    act(() => result.current.onTabChange('savedMap'));

    expect(result.current.activeTab).toBe('savedMap');
  });

  it("'savedMap' 탭에서 onModeChange('view')를 호출하면 activeTab이 'positioningMap'으로 돌아온다", () => {
    const { result } = renderHook(() => usePositioningMapPanel());
    act(() => result.current.onTabChange('savedMap'));

    act(() => result.current.onModeChange('view'));

    expect(result.current.activeTab).toBe('positioningMap');
  });

  it('startSelecting() 호출 시 bottomBarRef.current.startSelection이 호출된다', () => {
    const { result } = renderHook(() => usePositioningMapPanel());
    const startSelection = vi.fn();
    result.current.bottomBarRef.current = {
      startSelection,
      backToView: vi.fn(),
    };

    act(() => result.current.startSelecting());

    expect(startSelection).toHaveBeenCalledTimes(1);
  });

  it('close() 호출 시 bottomBarRef.current.backToView가 호출된다', () => {
    const { result } = renderHook(() => usePositioningMapPanel());
    const backToView = vi.fn();
    result.current.bottomBarRef.current = {
      startSelection: vi.fn(),
      backToView,
    };

    act(() => result.current.close());

    expect(backToView).toHaveBeenCalledTimes(1);
  });

  it('bottomBarRef.current가 null일 때 startSelecting/close 호출해도 에러가 발생하지 않는다', () => {
    const { result } = renderHook(() => usePositioningMapPanel());

    expect(() => act(() => result.current.startSelecting())).not.toThrow();
    expect(() => act(() => result.current.close())).not.toThrow();
  });

  it("toggleBlock으로 블록을 선택한 뒤 onModeChange('view') 호출 시 selectedBlockIds가 빈 Set이 된다", () => {
    const { result } = renderHook(() => usePositioningMapPanel());

    act(() => result.current.toggleBlock('a'));
    act(() => result.current.onModeChange('view'));

    expect(result.current.selectedBlockIds.size).toBe(0);
  });

  it("selectedBlockIds가 이미 빈 상태면 onModeChange('view') 호출 전후로 참조가 동일하게 유지된다", () => {
    // 회귀 테스트: 매번 새 Set을 만들면 BottomBar의 useEffect([mode, onModeChange])와
    // 맞물려 무한 리렌더 루프가 나는 버그가 있었다.
    const { result } = renderHook(() => usePositioningMapPanel());
    const before = result.current.selectedBlockIds;

    act(() => result.current.onModeChange('view'));

    expect(result.current.selectedBlockIds).toBe(before);
  });
});
