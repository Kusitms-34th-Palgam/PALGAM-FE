import { act, renderHook } from '@testing-library/react';
import { useDebouncedSearch } from '@/hooks/useDebouncedSearch';

describe('useDebouncedSearch', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('input은 즉시 바뀌고 keyword는 입력이 멈춘 뒤에 공백 제거·소문자로 바뀐다', () => {
    const { result } = renderHook(() => useDebouncedSearch(1000));

    act(() => result.current.setInput('  Coffee '));
    expect(result.current.input).toBe('  Coffee ');
    expect(result.current.keyword).toBe('');

    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.keyword).toBe('coffee');
  });

  it('대기 중 다시 입력하면 타이머가 다시 시작돼 마지막 입력만 반영된다', () => {
    const { result } = renderHook(() => useDebouncedSearch(1000));

    act(() => result.current.setInput('co'));
    act(() => vi.advanceTimersByTime(900));
    act(() => result.current.setInput('coffee'));
    act(() => vi.advanceTimersByTime(900));
    expect(result.current.keyword).toBe('');

    act(() => vi.advanceTimersByTime(100));
    expect(result.current.keyword).toBe('coffee');
  });

  it('clear는 대기 없이 input과 keyword를 모두 비운다', () => {
    const { result } = renderHook(() => useDebouncedSearch(1000));

    act(() => result.current.setInput('coffee'));
    act(() => vi.advanceTimersByTime(1000));
    act(() => result.current.clear());

    expect(result.current.input).toBe('');
    expect(result.current.keyword).toBe('');
  });
});
