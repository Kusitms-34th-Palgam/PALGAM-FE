import { renderHook } from '@testing-library/react';
import type { RefObject } from 'react';
import { useClickOutside } from '@/hooks/useClickOutside';

function createRef(el: HTMLElement): RefObject<HTMLElement | null> {
  return { current: el };
}

function firePointerDown(el: HTMLElement) {
  el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
}

describe('useClickOutside', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('enabled=false이면 바깥 클릭이 발생해도 onOutsideClick이 호출되지 않는다', () => {
    const inside = document.createElement('div');
    const outside = document.createElement('div');
    document.body.append(inside, outside);
    const onOutsideClick = vi.fn();

    renderHook(() =>
      useClickOutside([createRef(inside)], onOutsideClick, false)
    );
    firePointerDown(outside);

    expect(onOutsideClick).not.toHaveBeenCalled();
  });

  it('enabled=true일 때 등록된 ref 바깥을 클릭하면 onOutsideClick이 호출된다', () => {
    const inside = document.createElement('div');
    const outside = document.createElement('div');
    document.body.append(inside, outside);
    const onOutsideClick = vi.fn();

    renderHook(() =>
      useClickOutside([createRef(inside)], onOutsideClick, true)
    );
    firePointerDown(outside);

    expect(onOutsideClick).toHaveBeenCalledTimes(1);
  });

  it('enabled=true일 때 등록된 ref 내부를 클릭하면 onOutsideClick이 호출되지 않는다', () => {
    const inside = document.createElement('div');
    const child = document.createElement('span');
    inside.append(child);
    document.body.append(inside);
    const onOutsideClick = vi.fn();

    renderHook(() =>
      useClickOutside([createRef(inside)], onOutsideClick, true)
    );
    firePointerDown(child);

    expect(onOutsideClick).not.toHaveBeenCalled();
  });

  it('여러 ref 중 하나(트리거 버튼 ref)에 포함된 클릭은 outside로 취급하지 않는다', () => {
    const trigger = document.createElement('button');
    const popover = document.createElement('div');
    document.body.append(trigger, popover);
    const onOutsideClick = vi.fn();

    renderHook(() =>
      useClickOutside(
        [createRef(trigger), createRef(popover)],
        onOutsideClick,
        true
      )
    );
    firePointerDown(trigger);

    expect(onOutsideClick).not.toHaveBeenCalled();
  });

  it('enabled가 true에서 false로 바뀌면 리스너가 정리되어 이후 바깥 클릭에도 onOutsideClick이 호출되지 않는다', () => {
    const inside = document.createElement('div');
    const outside = document.createElement('div');
    document.body.append(inside, outside);
    const onOutsideClick = vi.fn();

    const { rerender } = renderHook(
      ({ enabled }: { enabled: boolean }) =>
        useClickOutside([createRef(inside)], onOutsideClick, enabled),
      { initialProps: { enabled: true } }
    );
    rerender({ enabled: false });
    firePointerDown(outside);

    expect(onOutsideClick).not.toHaveBeenCalled();
  });
});
