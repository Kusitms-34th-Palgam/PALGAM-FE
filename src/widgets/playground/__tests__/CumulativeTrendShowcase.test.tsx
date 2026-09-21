import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { CumulativeTrendShowcase } from '@/widgets/playground/CumulativeTrendShowcase';

describe('CumulativeTrendShowcase', () => {
  it("초기 렌더 시 트리거 라벨 '주간'/'전체 사업'과 축 라벨 '8월 1째주'가 표시된다", () => {
    render(<CumulativeTrendShowcase />);

    expect(screen.getByText('8월 1째주')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '주간' })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '전체 사업' })
    ).toBeInTheDocument();
  });

  it("기간 트리거에서 '일간'을 클릭하면 7개의 축 라벨이 표시된다", async () => {
    const user = userEvent.setup();
    render(<CumulativeTrendShowcase />);

    await user.click(screen.getByRole('button', { name: '주간' }));
    await user.click(screen.getByRole('menuitem', { name: '일간' }));

    expect(screen.getAllByText(/^\d+월 \d+일$/)).toHaveLength(7);
    expect(screen.getByText('9월 16일')).toBeInTheDocument();
  });

  it("사업부 트리거에서 '키친솔루션사업부'를 클릭하면 line path가 4개에서 1개로 줄어든다", async () => {
    const user = userEvent.setup();
    const { container } = render(<CumulativeTrendShowcase />);

    expect(container.querySelectorAll('path[fill="none"]')).toHaveLength(4);

    await user.click(screen.getByRole('button', { name: '전체 사업' }));
    await user.click(
      screen.getByRole('menuitem', { name: '키친솔루션사업부' })
    );

    expect(container.querySelectorAll('path[fill="none"]')).toHaveLength(1);
  });
});
