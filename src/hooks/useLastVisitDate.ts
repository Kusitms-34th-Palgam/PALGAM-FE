import { useEffect, useState } from 'react';

const LAST_VISIT_DATE_KEY = 'lastVisitDate';

// toISOString()은 UTC 기준이라 KST 자정~오전 9시 사이에 날짜가 하루 밀리므로 로컬 날짜 요소로 직접 조합한다
const getToday = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
};

// 이전 방문 시 저장된 날짜를 이번 렌더에 보여주고, 이번 방문 날짜로 갱신해 다음 방문 때를 대비한다
export function useLastVisitDate(): string {
  const [lastVisitDate] = useState(
    () => localStorage.getItem(LAST_VISIT_DATE_KEY) ?? getToday()
  );

  useEffect(() => {
    localStorage.setItem(LAST_VISIT_DATE_KEY, getToday());
  }, []);

  return lastVisitDate;
}
