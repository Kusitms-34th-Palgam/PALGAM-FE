import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { DetailPanelHeader } from '@/widgets/seed-pool/DetailPanelHeader';

describe('DetailPanelHeader', () => {
  it('label이 뒤로 버튼 이름으로 표시되고, 클릭하면 onBack이 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleBack = vi.fn();
    render(<DetailPanelHeader label="고객 기회 근거" onBack={handleBack} />);

    await user.click(screen.getByRole('button', { name: '고객 기회 근거' }));

    expect(handleBack).toHaveBeenCalledTimes(1);
  });

  it('닫기 버튼을 클릭하면 onClose가 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();
    render(
      <DetailPanelHeader
        label="시장성 상세"
        onBack={vi.fn()}
        onClose={handleClose}
      />
    );

    await user.click(screen.getByRole('button', { name: '닫기' }));

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('onClose가 없어도 닫기 버튼은 렌더되고 클릭해도 에러가 나지 않는다', async () => {
    const user = userEvent.setup();
    render(<DetailPanelHeader label="시장성 상세" onBack={vi.fn()} />);

    const closeButton = screen.getByRole('button', { name: '닫기' });
    await user.click(closeButton);

    expect(closeButton).toBeInTheDocument();
  });
});
