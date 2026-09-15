import { getTimeGreeting } from '@/utils/getTimeGreeting';

describe('getTimeGreeting', () => {
  it('6시~11시는 Good Morning!을 반환한다', () => {
    expect(getTimeGreeting(new Date(2026, 8, 14, 6))).toBe('Good Morning!');
    expect(getTimeGreeting(new Date(2026, 8, 14, 11))).toBe('Good Morning!');
  });

  it('12시~17시는 Good Afternoon!을 반환한다', () => {
    expect(getTimeGreeting(new Date(2026, 8, 14, 12))).toBe('Good Afternoon!');
    expect(getTimeGreeting(new Date(2026, 8, 14, 17))).toBe('Good Afternoon!');
  });

  it('18시~05시는 Good Evening!을 반환한다', () => {
    expect(getTimeGreeting(new Date(2026, 8, 14, 18))).toBe('Good Evening!');
    expect(getTimeGreeting(new Date(2026, 8, 14, 23))).toBe('Good Evening!');
    expect(getTimeGreeting(new Date(2026, 8, 14, 0))).toBe('Good Evening!');
    expect(getTimeGreeting(new Date(2026, 8, 14, 5))).toBe('Good Evening!');
  });
});
