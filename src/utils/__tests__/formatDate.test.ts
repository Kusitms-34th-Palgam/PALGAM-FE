import { formatDate } from '@/utils/formatDate';

describe('formatDate', () => {
  it('ISO 날짜 문자열을 "YY.MM.DD"로 변환한다', () => {
    expect(formatDate('2026-08-27')).toBe('26.08.27');
  });

  it('월/일이 0 패딩된 한 자리 수여도 그대로 유지된다', () => {
    expect(formatDate('2025-01-05')).toBe('25.01.05');
  });

  it('빈 문자열을 넣으면 빈 문자열을 반환한다', () => {
    expect(formatDate('')).toBe('');
  });

  it('구분자가 없는 문자열을 넣으면 앞 2자리만 잘라내고 나머지는 그대로 반환한다', () => {
    expect(formatDate('20260827')).toBe('260827');
  });
});
