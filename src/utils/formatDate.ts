// "2026-08-27" → "26.08.27", "2026-09-21T07:48:53.248Z" → "26.09.21"
// 시각이 붙은 값은 UTC를 KST 기준 날짜로 바꾼다
export function formatDate(isoDate: string): string {
  const date = isoDate.includes('T')
    ? new Date(isoDate).toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' })
    : isoDate;
  return date.slice(2).replaceAll('-', '.');
}

// "2026-08-27" → "2026-08-27", "2026-09-21T07:48:53.248Z" → "2026-09-21"
// 시각이 붙은 값은 UTC를 KST 기준 날짜로 바꾼다
export function formatFullDate(isoDate: string): string {
  return isoDate.includes('T')
    ? new Date(isoDate).toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' })
    : isoDate;
}
