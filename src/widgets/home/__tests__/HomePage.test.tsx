import { render, screen } from '@testing-library/react';
import { HomePage } from '@/widgets/home/HomePage';

describe('HomePage', () => {
  it('라벨을 렌더한다', () => {
    render(<HomePage />);

    expect(screen.getByText('Home')).toBeInTheDocument();
  });
});
