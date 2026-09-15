import { render, screen } from '@testing-library/react';
import { HomeGreeting } from '@/widgets/home/HomeGreeting';

describe('HomeGreeting', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('newSeedCount·userName·lastVisitDate가 화면에 그대로 렌더된다', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 8, 14, 9));

    render(
      <HomeGreeting
        userName="은우"
        newSeedCount={6}
        lastVisitDate="2026-08-29"
      />
    );

    expect(
      screen.getByText('지난 방문 이후 새롭게 주목할 시드가 6개 있습니다.')
    ).toBeInTheDocument();
    expect(screen.getByText('은우님, Good Morning!')).toBeInTheDocument();
    expect(screen.getByText('마지막 방문: 2026-08-29')).toBeInTheDocument();
  });

  it('점심 시간대(12~17시)에는 Good Afternoon!이 표시된다', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 8, 14, 14));

    render(
      <HomeGreeting
        userName="은우"
        newSeedCount={0}
        lastVisitDate="2026-08-29"
      />
    );

    expect(screen.getByText('은우님, Good Afternoon!')).toBeInTheDocument();
  });

  it('저녁 시간대(18~05시)에는 Good Evening!이 표시된다', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 8, 14, 20));

    render(
      <HomeGreeting
        userName="은우"
        newSeedCount={0}
        lastVisitDate="2026-08-29"
      />
    );

    expect(screen.getByText('은우님, Good Evening!')).toBeInTheDocument();
  });
});
