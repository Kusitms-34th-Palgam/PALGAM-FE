// 소수 maxFractionDigits자리까지 반올림하고 후행 0은 뗀다. null이면 "-"
// 58.333 → "58.33점", 50 → "50점", 70.67(0자리) → "71점"
export function formatScore(
  value: number | null,
  maxFractionDigits = 2
): string {
  if (value == null) return '-';
  return `${Number(value.toFixed(maxFractionDigits))}점`;
}

// 4.8 → "4.8%", signed면 양수에 "+" (-2 → "-2%", 0 → "0%")
export function formatPercent(value: number, signed = false): string {
  const rounded = Number(value.toFixed(2));
  return `${signed && rounded > 0 ? '+' : ''}${rounded}%`;
}

// 성장률 변화용 퍼센트포인트. 5.7 → "+5.7%p", -1.4 → "-1.4%p", 0 → "0%p"
export function formatPercentPoint(value: number): string {
  return `${formatPercent(value, true)}p`;
}
