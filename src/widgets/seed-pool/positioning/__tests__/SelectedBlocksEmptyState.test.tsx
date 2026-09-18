import { render, screen } from '@testing-library/react';
import { SelectedBlocksEmptyState } from '@/widgets/seed-pool/positioning/SelectedBlocksEmptyState';

describe('SelectedBlocksEmptyState', () => {
  it('기본 렌더 시 아이콘·제목·본문이 보인다', () => {
    const { container } = render(<SelectedBlocksEmptyState />);

    expect(screen.getByText('블록을 선택해 주세요.')).toBeInTheDocument();
    expect(container.textContent).toContain(
      '오른쪽 보드에서 2~10개의 블록을 선택해'
    );
    expect(container.querySelector('svg')).not.toBeNull();
  });
});
