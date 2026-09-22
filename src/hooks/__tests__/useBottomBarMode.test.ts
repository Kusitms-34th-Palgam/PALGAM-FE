import { act, renderHook } from '@testing-library/react';
import { useState } from 'react';
import { useBottomBarMode } from '@/hooks/useBottomBarMode';
import type { ViewType } from '@/types/seed-pool/viewType';

// mapText·viewType·포지셔닝 열림 여부는 훅이 아니라 호출부(SeedPoolPage, URL)가 소유한다 — 테스트에서는
// 이 얇은 래퍼가 그 "호출부" 역할을 대신하고, 값과 setter를 그대로 다시 노출한다.
function useHarness(
  params: Partial<
    Pick<
      Parameters<typeof useBottomBarMode>[0],
      'onViewTypeChange' | 'onCreateMap'
    >
  > = {}
) {
  const [mapText, setMapText] = useState('');
  const [viewType, setViewType] = useState<ViewType>('trendMap');
  const [isPositioning, setIsPositioning] = useState(false);
  const bottomBar = useBottomBarMode({
    onCreateMap: params.onCreateMap,
    onViewTypeChange: (next) => {
      setViewType(next);
      params.onViewTypeChange?.(next);
    },
    isPositioning,
    onPositioningChange: setIsPositioning,
    mapText,
    onMapTextChange: setMapText,
  });
  return {
    ...bottomBar,
    mapText,
    setMapText,
    viewType,
    isPositioning,
    setIsPositioning,
  };
}

describe('useBottomBarMode', () => {
  it('초기 상태는 mode=view, viewType=trendMap, mapText=""이다', () => {
    const { result } = renderHook(() => useHarness({}));

    expect(result.current.mode).toBe('view');
    expect(result.current.viewType).toBe('trendMap');
    expect(result.current.mapText).toBe('');
  });

  it('startSelection() 호출 시 mode가 selection으로 바뀐다', () => {
    const { result } = renderHook(() => useHarness({}));

    act(() => result.current.startSelection());

    expect(result.current.mode).toBe('selection');
  });

  it('startMapEdit() 호출 시 mode가 mapEdit으로 바뀐다', () => {
    const { result } = renderHook(() => useHarness({}));

    act(() => result.current.startSelection());
    act(() => result.current.startMapEdit());

    expect(result.current.mode).toBe('mapEdit');
  });

  it('mapText가 채워진 상태에서 backToView() 호출 시 mode=view, mapText=""로 초기화된다', () => {
    const { result } = renderHook(() => useHarness({}));
    act(() => result.current.startSelection());
    act(() => result.current.startMapEdit());
    act(() => result.current.setMapText('신규 맵'));

    act(() => result.current.backToView());

    expect(result.current.mode).toBe('view');
    expect(result.current.mapText).toBe('');
  });

  it('mapEditAddBlock 상태에서 backToSelection() 호출 시 mode만 selection으로 바뀌고 isPositioning·mapText는 유지된다', () => {
    const handleCreateMap = vi.fn((_name: string, onSuccess: () => void) =>
      onSuccess()
    );
    const { result } = renderHook(() =>
      useHarness({ onCreateMap: handleCreateMap })
    );
    act(() => result.current.startSelection());
    act(() => result.current.startMapEdit());
    act(() => result.current.setMapText('저장된 맵'));
    act(() => result.current.handleSaveMap());
    expect(result.current.mode).toBe('mapEditAddBlock');

    act(() => result.current.backToSelection());

    expect(result.current.mode).toBe('selection');
    expect(result.current.isPositioning).toBe(true);
    expect(result.current.mapText).toBe('저장된 맵');
  });

  it("handleViewTypeChange('right') 호출 시 viewType이 list로 바뀌고 onViewTypeChange가 'list'로 호출된다", () => {
    const handleViewTypeChange = vi.fn();
    const { result } = renderHook(() =>
      useHarness({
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
        onCreateMap: handleCreateMap,
      })
    );
    act(() => result.current.startSelection());
    act(() => result.current.startMapEdit());
    act(() => result.current.setMapText('   '));

    act(() => result.current.handleSaveMap());

    expect(handleCreateMap).not.toHaveBeenCalled();
    expect(result.current.mode).toBe('mapEdit');
  });

  it('mapText에 값이 있을 때 handleSaveMap() 호출 시 onCreateMap이 해당 값으로 호출되고, 저장 성공(onSuccess) 후 mode가 mapEditAddBlock으로 바뀐다', () => {
    // 저장 API가 비동기라 onCreateMap은 (name, onSuccess)로 호출된다 — 실제 훅은 API 성공
    // 시점에야 onSuccess를 부르므로, mock에서 즉시 호출해 성공 케이스를 흉내낸다.
    const handleCreateMap = vi.fn((_name: string, onSuccess: () => void) =>
      onSuccess()
    );
    const { result } = renderHook(() =>
      useHarness({
        onCreateMap: handleCreateMap,
      })
    );
    act(() => result.current.startSelection());
    act(() => result.current.startMapEdit());
    act(() => result.current.setMapText('신규 맵'));

    act(() => result.current.handleSaveMap());

    expect(handleCreateMap).toHaveBeenCalledWith(
      '신규 맵',
      expect.any(Function)
    );
    expect(result.current.mode).toBe('mapEditAddBlock');
  });

  it('저장 API가 아직 성공하지 않았으면(onSuccess 미호출) mode가 mapEdit에 머무른다', () => {
    const handleCreateMap = vi.fn();
    const { result } = renderHook(() =>
      useHarness({ onCreateMap: handleCreateMap })
    );
    act(() => result.current.startSelection());
    act(() => result.current.startMapEdit());
    act(() => result.current.setMapText('신규 맵'));

    act(() => result.current.handleSaveMap());

    expect(result.current.mode).toBe('mapEdit');
  });

  it('맵 이름 앞뒤 공백은 제거하고 onCreateMap에 전달한다', () => {
    const handleCreateMap = vi.fn();
    const { result } = renderHook(() =>
      useHarness({ onCreateMap: handleCreateMap })
    );
    act(() => result.current.setMapText('  신규 맵 '));

    act(() => result.current.handleSaveMap());

    expect(handleCreateMap).toHaveBeenCalledWith(
      '신규 맵',
      expect.any(Function)
    );
  });

  it('startSelection() 호출 시 포지셔닝 열림이 요청되어 isPositioning이 true가 된다', () => {
    const { result } = renderHook(() => useHarness({}));

    act(() => result.current.startSelection());

    expect(result.current.isPositioning).toBe(true);
  });

  it('포지셔닝이 열려 있지 않으면 startMapEdit()을 호출해도 mode는 view다', () => {
    const { result } = renderHook(() => useHarness({}));

    act(() => result.current.startMapEdit());

    expect(result.current.mode).toBe('view');
  });

  it('포지셔닝이 외부(URL 뒤로가기 등)에서 닫히면 하위 단계와 맵 이름이 초기화되어, 다시 열면 selection부터 시작한다', () => {
    const { result } = renderHook(() => useHarness({}));
    act(() => result.current.startSelection());
    act(() => result.current.startMapEdit());
    act(() => result.current.setMapText('신규 맵'));

    act(() => result.current.setIsPositioning(false));
    expect(result.current.mode).toBe('view');
    expect(result.current.mapText).toBe('');

    act(() => result.current.setIsPositioning(true));
    expect(result.current.mode).toBe('selection');
  });
});
