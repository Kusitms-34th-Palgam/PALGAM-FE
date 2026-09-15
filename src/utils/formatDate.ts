// "2026-08-27" → "26.08.27"
export function formatDate(isoDate: string): string {
  return isoDate.slice(2).replaceAll('-', '.');
}
