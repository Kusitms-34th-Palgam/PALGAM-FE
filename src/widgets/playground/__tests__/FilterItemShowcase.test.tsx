import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { FilterItemShowcase } from '@/widgets/playground/FilterItemShowcase';

describe('FilterItemShowcase', () => {
  it('초기 렌더 시 M 체크박스는 미체크, S 체크박스는 체크되어 있고 +5 뱃지가 보인다', () => {
    render(<FilterItemShowcase />);
    const [mCheckbox, sCheckbox] = screen.getAllByRole('checkbox');

    expect(mCheckbox).not.toBeChecked();
    expect(sCheckbox).toBeChecked();
    expect(screen.getByText('+5')).toBeInTheDocument();
  });

  it('M 체크박스를 클릭하면 체크 상태로 바뀌고, S 체크박스 상태는 그대로 유지된다', async () => {
    const user = userEvent.setup();
    render(<FilterItemShowcase />);
    const [mCheckbox, sCheckbox] = screen.getAllByRole('checkbox');

    await user.click(mCheckbox);

    expect(mCheckbox).toBeChecked();
    expect(sCheckbox).toBeChecked();
  });

  it('S 체크박스를 클릭하면 체크 해제되고, M 체크박스 상태는 그대로 유지된다', async () => {
    const user = userEvent.setup();
    render(<FilterItemShowcase />);
    const [mCheckbox, sCheckbox] = screen.getAllByRole('checkbox');

    await user.click(sCheckbox);

    expect(sCheckbox).not.toBeChecked();
    expect(mCheckbox).not.toBeChecked();
  });
});
