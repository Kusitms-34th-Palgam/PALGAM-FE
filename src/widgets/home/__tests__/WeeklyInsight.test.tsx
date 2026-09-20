import { render, screen } from '@testing-library/react';
import { WeeklyInsight } from '@/widgets/home/WeeklyInsight';

describe('WeeklyInsight', () => {
  it('title과 description이 그대로 렌더된다', () => {
    render(
      <WeeklyInsight title="주간 인사이트" description="이번 주 트렌드 요약" />
    );

    expect(screen.getByText('주간 인사이트')).toBeInTheDocument();
    expect(screen.getByText('이번 주 트렌드 요약')).toBeInTheDocument();
  });

  it('title과 description은 서로 다른 텍스트 스타일 클래스를 갖는다', () => {
    render(
      <WeeklyInsight title="주간 인사이트" description="이번 주 트렌드 요약" />
    );

    expect(screen.getByText('주간 인사이트')).toHaveClass('text-title-1');
    expect(screen.getByText('이번 주 트렌드 요약').closest('p')).toHaveClass(
      'text-body-3'
    );
  });

  it('className prop으로 전달한 커스텀 클래스가 병합된다', () => {
    const { container } = render(
      <WeeklyInsight
        title="주간 인사이트"
        description="이번 주 트렌드 요약"
        className="custom-class"
      />
    );
    const wrapper = container.firstElementChild as HTMLElement;

    expect(wrapper).toHaveClass('custom-class');
  });

  it('className 미전달 시 기본 레이아웃 클래스만 적용된다', () => {
    const { container } = render(
      <WeeklyInsight title="주간 인사이트" description="이번 주 트렌드 요약" />
    );
    const wrapper = container.firstElementChild as HTMLElement;

    expect(wrapper).toHaveClass('bg-background-normal');
  });
});
