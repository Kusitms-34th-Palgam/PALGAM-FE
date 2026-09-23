import { formatDate, formatFullDate } from '@/utils/formatDate';

describe('formatDate', () => {
  it('ISO 날짜 문자열을 "YY.MM.DD"로 변환한다', () => {
    expect(formatDate('2026-08-27')).toBe('26.08.27');
  });

  it('월/일이 0 패딩된 한 자리 수여도 그대로 유지된다', () => {
    expect(formatDate('2025-01-05')).toBe('25.01.05');
  });

  it('시각이 붙은 ISO 문자열은 날짜 부분만 "YY.MM.DD"로 변환한다', () => {
    expect(formatDate('2026-09-21T07:48:53.248Z')).toBe('26.09.21');
  });

  it('시각이 붙은 값은 UTC가 아니라 한국 시간 기준 날짜로 변환한다', () => {
    // UTC 15:30은 한국 시간으로 다음 날 00:30이다
    expect(formatDate('2026-09-20T15:30:00Z')).toBe('26.09.21');
  });

  it('빈 문자열을 넣으면 빈 문자열을 반환한다', () => {
    expect(formatDate('')).toBe('');
  });

  it('구분자가 없는 문자열을 넣으면 앞 2자리만 잘라내고 나머지는 그대로 반환한다', () => {
    expect(formatDate('20260827')).toBe('260827');
  });
});

describe('formatFullDate', () => {
  it('시각이 없는 ISO 날짜 문자열은 그대로 반환한다', () => {
    expect(formatFullDate('2026-08-27')).toBe('2026-08-27');
  });

  it('시각이 붙은 ISO 문자열은 날짜 부분만 "YYYY-MM-DD"로 변환한다', () => {
    expect(formatFullDate('2026-09-21T07:48:53.248Z')).toBe('2026-09-21');
  });

  it('시각이 붙은 값은 UTC가 아니라 한국 시간 기준 날짜로 변환한다', () => {
    // UTC 15:30은 한국 시간으로 다음 날 00:30이다
    expect(formatFullDate('2026-09-20T15:30:00Z')).toBe('2026-09-21');
  });

  it('빈 문자열을 넣으면 빈 문자열을 반환한다', () => {
    expect(formatFullDate('')).toBe('');
  });
});
