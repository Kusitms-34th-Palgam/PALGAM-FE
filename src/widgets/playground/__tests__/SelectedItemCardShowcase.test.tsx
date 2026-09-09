import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { SelectedItemCardShowcase } from '@/widgets/playground/SelectedItemCardShowcase';

const PROPERTIES = ['미래사업', '혁신사업', '안정사업', '확장사업'];

describe('SelectedItemCardShowcase', () => {
  it('네 가지 property 카드가 모두 렌더된다', () => {
    render(<SelectedItemCardShowcase />);

    PROPERTIES.forEach((property) => {
      expect(screen.getByText(property)).toBeInTheDocument();
    });
  });

  it('한 property 카드를 클릭하면 해당 카드만 체크 상태가 토글되고 다른 property 카드는 영향받지 않는다', async () => {
    const user = userEvent.setup();
    render(<SelectedItemCardShowcase />);

    const getIcon = (property: string) =>
      screen.getByText(property).closest('button')?.querySelector('svg');

    PROPERTIES.forEach((property) => {
      expect(getIcon(property)).toHaveClass('text-foreground-primary');
    });

    await user.click(screen.getByText('안정사업').closest('button')!);

    expect(getIcon('안정사업')).toHaveClass('text-foreground-tetiary');
    expect(getIcon('미래사업')).toHaveClass('text-foreground-primary');
    expect(getIcon('혁신사업')).toHaveClass('text-foreground-primary');
    expect(getIcon('확장사업')).toHaveClass('text-foreground-primary');
  });

  it('배지 없는 카드의 체크 토글은 property 카드들과 독립적인 별도 state로 동작한다', async () => {
    const user = userEvent.setup();
    render(<SelectedItemCardShowcase />);

    const buttons = screen.getAllByRole('button');
    const noBadgeButton = buttons[0];

    expect(noBadgeButton.querySelector('svg')).toHaveClass(
      'text-foreground-primary'
    );

    await user.click(noBadgeButton);

    expect(noBadgeButton.querySelector('svg')).toHaveClass(
      'text-foreground-tetiary'
    );
    PROPERTIES.forEach((property) => {
      expect(
        screen.getByText(property).closest('button')?.querySelector('svg')
      ).toHaveClass('text-foreground-primary');
    });
  });
});
