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

  it('마운트 시 onSelectedPropertiesChange가 4개 전체를 담아 호출된다', () => {
    const handleChange = vi.fn();
    render(<FilterBar onSelectedPropertiesChange={handleChange} />);

    expect(handleChange).toHaveBeenCalledWith([
      'FUTURE',
      'INNOVATION',
      'EXPANSION',
      'STABLE',
    ]);
  });

  it('칩 하나를 해제하면 나머지 3개만 담아 onSelectedPropertiesChange를 호출한다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<FilterBar onSelectedPropertiesChange={handleChange} />);

    await user.click(screen.getByRole('button', { name: '미래사업' }));

    expect(handleChange).toHaveBeenLastCalledWith([
      'INNOVATION',
      'EXPANSION',
      'STABLE',
    ]);
  });

  it('서로 다른 칩 2개를 해제하면 남은 2개만 담아 onSelectedPropertiesChange를 호출한다(다중 선택)', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<FilterBar onSelectedPropertiesChange={handleChange} />);

    await user.click(screen.getByRole('button', { name: '미래사업' }));
    await user.click(screen.getByRole('button', { name: '확장사업' }));

    expect(handleChange).toHaveBeenLastCalledWith(['INNOVATION', 'STABLE']);
  });
});
