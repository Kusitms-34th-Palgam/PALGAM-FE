import { render, screen } from '@testing-library/react';
import { Spinner } from '@/components/Spinner';

describe('Spinner', () => {
  it('status 역할과 "로딩 중" 이름으로 렌더된다', () => {
    render(<Spinner />);

    expect(screen.getByRole('status', { name: '로딩 중' })).toBeInTheDocument();
  });

  it('className prop 전달 시 기본 클래스와 병합된다', () => {
    render(<Spinner className="size-12" />);

    expect(screen.getByRole('status')).toHaveClass('size-12', 'animate-spin');
  });
});
