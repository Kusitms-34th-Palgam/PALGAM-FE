import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { InformationCard } from '@/widgets/seed-pool/InformationCard';

describe('InformationCard', () => {
  it('제목이 heading으로 렌더되고 children이 함께 렌더된다', () => {
    render(
      <InformationCard title="시장성">
        <p>본문 내용</p>
      </InformationCard>
    );

    expect(screen.getByRole('heading', { name: '시장성' })).toBeInTheDocument();
    expect(screen.getByText('본문 내용')).toBeInTheDocument();
  });

  it('score를 주면 표시되고, 생략하면 점수 텍스트가 없다', () => {
    const { rerender } = render(
      <InformationCard title="고객 기회" score="38.88점">
        <p>본문</p>
      </InformationCard>
    );
    expect(screen.getByText('38.88점')).toBeInTheDocument();

    rerender(
      <InformationCard title="고객 기회">
        <p>본문</p>
      </InformationCard>
    );
    expect(screen.queryByText('38.88점')).not.toBeInTheDocument();
  });

  it('onClick을 주면 제목 행이 버튼이 되어 클릭 시 onClick이 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <InformationCard title="시장성" onClick={handleClick}>
        <p>본문</p>
      </InformationCard>
    );

    await user.click(screen.getByRole('button', { name: '시장성' }));

    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('heading', { name: '시장성' })).toBeInTheDocument();
  });

  it('onClick이 없으면 제목 행은 버튼이 아니다', () => {
    render(
      <InformationCard title="시장성">
        <p>본문</p>
      </InformationCard>
    );

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
