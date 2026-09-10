import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { FilterBar } from '@/widgets/seed-pool/FilterBar';

describe('FilterBar', () => {
  it('필터 라벨과 4개 성격 칩, 안내 버튼을 렌더한다', () => {
    render(<FilterBar />);

    expect(screen.getByText('필터')).toBeInTheDocument();
    for (const property of ['미래사업', '혁신사업', '안정사업', '확장사업']) {
      expect(
        screen.getByRole('button', { name: property })
      ).toBeInTheDocument();
    }
    expect(
      screen.getByRole('button', { name: 'LG 연관성 필터 안내' })
    ).toBeInTheDocument();
  });

  it('칩은 기본적으로 전부 선택된 상태다', () => {
    render(<FilterBar />);

    for (const property of ['미래사업', '혁신사업', '안정사업', '확장사업']) {
      expect(screen.getByRole('button', { name: property })).toHaveAttribute(
        'aria-pressed',
        'true'
      );
    }
  });

  it('칩을 클릭하면 해당 칩만 선택이 풀린다', async () => {
    const user = userEvent.setup();
    render(<FilterBar />);

    await user.click(screen.getByRole('button', { name: '미래사업' }));

    expect(screen.getByRole('button', { name: '미래사업' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
    expect(screen.getByRole('button', { name: '혁신사업' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });
});
