import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { SeedPoolPage } from '@/widgets/seed-pool/SeedPoolPage';

describe('SeedPoolPage', () => {
  it('기본 렌더 시 SideFilter의 사업부 항목과 BottomBar의 BubbleView 아이템이 함께 렌더된다', () => {
    render(<SeedPoolPage />);

    expect(screen.getByText('키친솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('포지셔닝 맵')).toBeInTheDocument();
  });

  it("'리스트' 세그먼트 클릭 시 초기 currentPage(1)이 반영되어 1 페이지 버튼이 active로 렌더된다", async () => {
    const user = userEvent.setup();
    render(<SeedPoolPage />);

    await user.click(screen.getByRole('button', { name: '리스트' }));

    expect(screen.getByRole('button', { name: '1' })).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it("'포지셔닝 맵' 클릭 시 Selection 화면으로 전환되고, selectedCount 초기값이 0이라 카운트 헤더와 전체 취소 버튼이 렌더되지 않는다", async () => {
    const user = userEvent.setup();
    render(<SeedPoolPage />);

    await user.click(screen.getByText('포지셔닝 맵'));

    expect(screen.queryByText('/10개 선택됨')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: '전체 취소' })
    ).not.toBeInTheDocument();
  });
});
