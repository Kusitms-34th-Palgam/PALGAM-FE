import { useEffect, useState } from 'react';

const SEARCH_DEBOUNCE_MS = 1000;

// 검색창 입력(input)은 즉시 보여주고, 필터에 쓸 검색어(keyword)는 입력이 멈춘 뒤에만 바꾼다 —
// 글자마다 목록이 다시 걸러지지 않게 한다. keyword는 앞뒤 공백 제거·소문자로 정규화해 돌려준다.
// clear는 대기 없이 둘 다 비운다(검색에 가려진 항목으로 바로 이동해야 할 때).
export function useDebouncedSearch(delayMs = SEARCH_DEBOUNCE_MS) {
  const [input, setInput] = useState('');
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    const timer = setTimeout(
      () => setKeyword(input.trim().toLowerCase()),
      delayMs
    );
    return () => clearTimeout(timer);
  }, [input, delayMs]);

  const clear = () => {
    setInput('');
    setKeyword('');
  };

  return { input, setInput, keyword, clear };
}
