import { render, screen } from '@testing-library/react';
import { InsightPage } from '@/widgets/insight/InsightPage';

describe('InsightPage', () => {
  it('라벨을 렌더한다', () => {
    render(<InsightPage />);

    expect(screen.getByText('Insight')).toBeInTheDocument();
  });
});
