import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { SavedMapsEmptyState } from '@/widgets/seed-pool/positioning/SavedMapsEmptyState';

describe('SavedMapsEmptyState', () => {
  it('기본 렌더링 시 안내 문구와 "블럭 선택하기" 버튼이 렌더된다', () => {
    render(<SavedMapsEmptyState />);

    expect(
      screen.getByText('우선 포지셔닝 맵을 선택해볼까요?')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '블럭 선택하기' })
    ).toBeInTheDocument();
  });

  it('"블럭 선택하기" 버튼 클릭 시 onStartSelecting이 호출된다', async () => {
    const user = userEvent.setup();
    const handleStartSelecting = vi.fn();
    render(<SavedMapsEmptyState onStartSelecting={handleStartSelecting} />);

    await user.click(screen.getByRole('button', { name: '블럭 선택하기' }));

    expect(handleStartSelecting).toHaveBeenCalledTimes(1);
  });

  it('onStartSelecting 미지정 시 버튼 클릭해도 에러 없이 동작한다', async () => {
    const user = userEvent.setup();
    render(<SavedMapsEmptyState />);

    await expect(
      user.click(screen.getByRole('button', { name: '블럭 선택하기' }))
    ).resolves.not.toThrow();
  });
});
