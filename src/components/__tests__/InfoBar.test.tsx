import { render, screen } from '@testing-library/react';
import { InfoBar } from '@/components/InfoBar';

describe('InfoBar', () => {
  it('기본 props로 렌더하면 배지 텍스트와 본문 텍스트가 화면에 표시된다', () => {
    render(<InfoBar badgeText="NEW" text="새로운 소식이 있어요" />);

    expect(screen.getByText('NEW')).toBeInTheDocument();
    expect(screen.getByText('새로운 소식이 있어요')).toBeInTheDocument();
  });

  it('text가 빈 문자열이면 배지는 정상 표시되고 본문 텍스트 영역은 빈 값으로 렌더된다', () => {
    const { container } = render(<InfoBar badgeText="NEW" text="" />);
    const paragraph = container.querySelector('p');

    expect(screen.getByText('NEW')).toBeInTheDocument();
    expect(paragraph).toBeInTheDocument();
    expect(paragraph).toHaveTextContent('');
  });

  it('badgeText가 빈 문자열이어도 배지 요소 자체는 렌더된다', () => {
    const { container } = render(<InfoBar badgeText="" text="본문" />);
    const badge = container.querySelector('span');

    expect(badge).toBeInTheDocument();
    expect(screen.getByText('본문')).toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 기존 클래스와 병합된다', () => {
    const { container } = render(
      <InfoBar badgeText="NEW" text="본문" className="custom-class" />
    );
    const infoBar = container.firstElementChild as HTMLElement;

    expect(infoBar).toHaveClass('custom-class');
    expect(infoBar).toHaveClass('bg-background-secondary');
  });
});
