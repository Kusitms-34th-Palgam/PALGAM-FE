import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { MEGATRENDS } from '@/constants/megatrends';
import { SideFilterShowcase } from '@/widgets/playground/SideFilterShowcase';

describe('SideFilterShowcase', () => {
  it('메가트렌드 탭으로 전환하면 MEGATRENDS 개수만큼 +5 뱃지가 모두 표시된다', async () => {
    const user = userEvent.setup();
    render(<SideFilterShowcase />);

    await user.click(screen.getByRole('button', { name: '메가트렌드' }));

    expect(screen.getAllByText('+5')).toHaveLength(MEGATRENDS.length);
  });
});
