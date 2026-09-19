import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { TopRankingShowcase } from '@/widgets/playground/TopRankingShowcase';

describe('TopRankingShowcase', () => {
  it('초기 렌더 시 마지막 클릭 문구가 표시되지 않는다', () => {
    render(<TopRankingShowcase />);

    expect(screen.queryByText(/마지막 클릭:/)).not.toBeInTheDocument();
  });

  it('항목을 클릭하면 해당 라벨이 마지막 클릭 문구로 표시된다', async () => {
    const user = userEvent.setup();
    render(<TopRankingShowcase />);

    await user.click(screen.getByText('AI 가전'));

    expect(screen.getByText('마지막 클릭: AI 가전')).toBeInTheDocument();
  });

  it('다른 항목을 이어서 클릭하면 마지막 클릭 문구가 새 라벨로 바뀌고 이전 라벨은 사라진다', async () => {
    const user = userEvent.setup();
    render(<TopRankingShowcase />);

    await user.click(screen.getByText('AI 가전'));
    await user.click(screen.getByText('에너지 절약'));

    expect(screen.getByText('마지막 클릭: 에너지 절약')).toBeInTheDocument();
    expect(screen.queryByText('마지막 클릭: AI 가전')).not.toBeInTheDocument();
  });
});
