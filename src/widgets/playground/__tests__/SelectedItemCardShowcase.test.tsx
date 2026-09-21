import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { SelectedItemCardShowcase } from '@/widgets/playground/SelectedItemCardShowcase';

const PROPERTIES = [
  '키친솔루션사업부',
  '리빙솔루션사업부',
  '빌트인/쿠킹사업부',
  '부품솔루션사업부',
];

describe('SelectedItemCardShowcase', () => {
  it('네 가지 businessDivision 카드가 모두 렌더된다', () => {
    render(<SelectedItemCardShowcase />);

    PROPERTIES.forEach((businessDivision) => {
      expect(screen.getByText(businessDivision)).toBeInTheDocument();
    });
  });

  it('한 businessDivision 카드를 클릭하면 해당 카드만 체크 상태가 토글되고 다른 businessDivision 카드는 영향받지 않는다', async () => {
    const user = userEvent.setup();
    render(<SelectedItemCardShowcase />);

    const getIcon = (businessDivision: string) =>
      screen
        .getByText(businessDivision)
        .closest('button')
        ?.querySelector('svg');

    PROPERTIES.forEach((businessDivision) => {
      expect(getIcon(businessDivision)).toHaveClass('text-foreground-primary');
    });

    await user.click(screen.getByText('빌트인/쿠킹사업부').closest('button')!);

    expect(getIcon('빌트인/쿠킹사업부')).toHaveClass('text-foreground-tetiary');
    expect(getIcon('키친솔루션사업부')).toHaveClass('text-foreground-primary');
    expect(getIcon('리빙솔루션사업부')).toHaveClass('text-foreground-primary');
    expect(getIcon('부품솔루션사업부')).toHaveClass('text-foreground-primary');
  });

  it('배지 없는 카드의 체크 토글은 businessDivision 카드들과 독립적인 별도 state로 동작한다', async () => {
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
    PROPERTIES.forEach((businessDivision) => {
      expect(
        screen
          .getByText(businessDivision)
          .closest('button')
          ?.querySelector('svg')
      ).toHaveClass('text-foreground-primary');
    });
  });
});
