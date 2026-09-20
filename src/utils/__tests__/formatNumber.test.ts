import { formatPercent, formatScore } from '@/utils/formatNumber';

describe('formatScore', () => {
  it('소수 2자리까지 반올림하고 "점"을 붙인다', () => {
    expect(formatScore(58.333)).toBe('58.33점');
  });

  it('후행 0은 제거한다', () => {
    expect(formatScore(50)).toBe('50점');
    expect(formatScore(64.5)).toBe('64.5점');
  });

  it('maxFractionDigits를 0으로 주면 정수로 반올림한다', () => {
    expect(formatScore(48.29, 0)).toBe('48점');
    expect(formatScore(70.67, 0)).toBe('71점');
  });

  it('null이면 "-"를 반환한다', () => {
    expect(formatScore(null)).toBe('-');
  });
});

describe('formatPercent', () => {
  it('기본은 부호 없이 %를 붙인다', () => {
    expect(formatPercent(35)).toBe('35%');
    expect(formatPercent(12.5)).toBe('12.5%');
  });

  it('signed면 양수에만 "+"를 붙이고 음수·0은 그대로 둔다', () => {
    expect(formatPercent(4.8, true)).toBe('+4.8%');
    expect(formatPercent(-2, true)).toBe('-2%');
    expect(formatPercent(0, true)).toBe('0%');
  });
});
