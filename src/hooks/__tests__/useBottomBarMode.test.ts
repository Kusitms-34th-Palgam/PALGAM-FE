import { act, renderHook } from '@testing-library/react';
import { useState } from 'react';
import { useBottomBarMode } from '@/hooks/useBottomBarMode';

// mapText는 이제 훅이 아니라 호출부가 소유한다(사이드바와 상태 공유를 위해) — 테스트에서는
// 이 얇은 래퍼가 그 "호출부" 역할을 대신하고, mapText/setMapText를 그대로 다시 노출해 아래
// 테스트 바디를 그대로 유지한다.
function useHarness(
  params: Omit<
    Parameters<typeof useBottomBarMode>[0],
    'mapText' | 'onMapTextChange'
  >
) {
  const [mapText, setMapText] = useState('');
  const bottomBar = useBottomBarMode({
    ...params,
    mapText,
    onMapTextChange: setMapText,
  });
  return { ...bottomBar, mapText, setMapText };
}

describe('useBottomBarMode', () => {
  it('초기 상태는 mode=view, viewType=trendMap, mapText=""이다', () => {
    const { result } = renderHook(() =>
      useHarness({ onClearSelection: () => {} })
    );

    expect(result.current.mode).toBe('view');
    expect(result.current.viewType).toBe('trendMap');
    expect(result.current.mapText).toBe('');
  });

  it('startSelection() 호출 시 mode가 selection으로 바뀐다', () => {
    const { result } = renderHook(() =>
      useHarness({ onClearSelection: () => {} })
    );

    act(() => result.current.startSelection());

    expect(result.current.mode).toBe('selection');
  });

  it('startMapEdit() 호출 시 mode가 mapEdit으로 바뀐다', () => {
    const { result } = renderHook(() =>
      useHarness({ onClearSelection: () => {} })
    );

    act(() => result.current.startMapEdit());

    expect(result.current.mode).toBe('mapEdit');
  });

  it('mapText가 채워진 상태에서 backToView() 호출 시 mode=view, mapText=""로 초기화된다', () => {
    const { result } = renderHook(() =>
      useHarness({ onClearSelection: () => {} })
    );
    act(() => result.current.startMapEdit());
    act(() => result.current.setMapText('신규 맵'));

    act(() => result.current.backToView());

    expect(result.current.mode).toBe('view');
    expect(result.current.mapText).toBe('');
  });

  it("handleViewTypeChange('right') 호출 시 viewType이 list로 바뀌고 onViewTypeChange가 'list'로 호출된다", () => {
    const handleViewTypeChange = vi.fn();
    const { result } = renderHook(() =>
      useHarness({
        onClearSelection: () => {},
        onViewTypeChange: handleViewTypeChange,
      })
    );

    act(() => result.current.handleViewTypeChange('right'));

    expect(result.current.viewType).toBe('list');
    expect(handleViewTypeChange).toHaveBeenCalledWith('list');
  });

  it("handleViewTypeChange('left') 호출 시 viewType이 trendMap이고 onViewTypeChange가 'trendMap'으로 호출된다", () => {
    const handleViewTypeChange = vi.fn();
    const { result } = renderHook(() =>
      useHarness({
        onClearSelection: () => {},
        onViewTypeChange: handleViewTypeChange,
      })
    );

    act(() => result.current.handleViewTypeChange('left'));

    expect(result.current.viewType).toBe('trendMap');
    expect(handleViewTypeChange).toHaveBeenCalledWith('trendMap');
  });

  it('mapText가 공백뿐일 때 handleSaveMap() 호출해도 onCreateMap이 호출되지 않고 mode도 바뀌지 않는다', () => {
    const handleCreateMap = vi.fn();
    const { result } = renderHook(() =>
      useHarness({
        onClearSelection: () => {},
        onCreateMap: handleCreateMap,
      })
    );
    act(() => result.current.startMapEdit());
    act(() => result.current.setMapText('   '));

    act(() => result.current.handleSaveMap());

    expect(handleCreateMap).not.toHaveBeenCalled();
    expect(result.current.mode).toBe('mapEdit');
  });

  it('mapText에 값이 있을 때 handleSaveMap() 호출 시 onCreateMap이 해당 값으로 호출되고 mode가 mapEditAddBlock으로 바뀐다', () => {
    const handleCreateMap = vi.fn();
    const { result } = renderHook(() =>
      useHarness({
        onClearSelection: () => {},
        onCreateMap: handleCreateMap,
      })
    );
    act(() => result.current.startMapEdit());
    act(() => result.current.setMapText('신규 맵'));

    act(() => result.current.handleSaveMap());

    expect(handleCreateMap).toHaveBeenCalledWith('신규 맵');
    expect(result.current.mode).toBe('mapEditAddBlock');
  });

  it('handleAddBlock() 호출 시 onClearSelection이 호출되고 mode=selection, mapText=""로 초기화된다', () => {
    const handleClearSelection = vi.fn();
    const { result } = renderHook(() =>
      useHarness({ onClearSelection: handleClearSelection })
    );
    act(() => result.current.startMapEdit());
    act(() => result.current.setMapText('신규 맵'));

    act(() => result.current.handleAddBlock());

    expect(handleClearSelection).toHaveBeenCalledTimes(1);
    expect(result.current.mode).toBe('selection');
    expect(result.current.mapText).toBe('');
  });
});
