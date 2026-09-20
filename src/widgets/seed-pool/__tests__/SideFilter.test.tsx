import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { SideFilter } from '@/widgets/seed-pool/SideFilter';

function getCheckboxByLabel(label: string) {
  return screen.getByRole('checkbox', { name: label });
}

describe('SideFilter', () => {
  it('초기 렌더 시 사업부 탭이 선택되어 사업부 목록만 보인다', () => {
    render(<SideFilter />);

    expect(screen.getByText('키친솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('리빙솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('빌트인/쿠킹사업부')).toBeInTheDocument();
    expect(screen.getByText('부품솔루션사업부')).toBeInTheDocument();
    expect(screen.queryByText('메가트렌드1')).not.toBeInTheDocument();
  });

  it('메가트렌드 탭을 클릭하면 사업부 목록은 사라지고 메가트렌드 목록이 보인다', async () => {
    const user = userEvent.setup();
    render(<SideFilter />);

    await user.click(screen.getByRole('button', { name: '메가트렌드' }));

    expect(screen.getByText('메가트렌드1')).toBeInTheDocument();
    expect(screen.getByText('메가트렌드9')).toBeInTheDocument();
    expect(screen.queryByText('키친솔루션사업부')).not.toBeInTheDocument();
  });

  it('selectedCategoryId에 해당하는 사업부만 체크되어 보인다', () => {
    render(<SideFilter selectedCategoryId="LIVING_SOLUTION" />);

    expect(getCheckboxByLabel('리빙솔루션사업부')).toBeChecked();
    expect(getCheckboxByLabel('키친솔루션사업부')).not.toBeChecked();
  });

  it('사업부를 체크하면 onCategoryChange가 해당 id로, 체크된 사업부를 다시 누르면 undefined로 호출된다', async () => {
    const user = userEvent.setup();
    const handleCategoryChange = vi.fn();
    const { rerender } = render(
      <SideFilter onCategoryChange={handleCategoryChange} />
    );

    await user.click(getCheckboxByLabel('키친솔루션사업부'));
    expect(handleCategoryChange).toHaveBeenLastCalledWith('KITCHEN_SOLUTION');

    rerender(
      <SideFilter
        selectedCategoryId="KITCHEN_SOLUTION"
        onCategoryChange={handleCategoryChange}
      />
    );
    await user.click(getCheckboxByLabel('키친솔루션사업부'));
    expect(handleCategoryChange).toHaveBeenLastCalledWith(undefined);
  });

  it('메가트렌드 체크박스는 여러 개를 동시에 체크할 수 있다 (다중 선택)', async () => {
    const user = userEvent.setup();
    render(<SideFilter />);
    await user.click(screen.getByRole('button', { name: '메가트렌드' }));

    await user.click(getCheckboxByLabel('메가트렌드1'));
    await user.click(getCheckboxByLabel('메가트렌드2'));

    expect(getCheckboxByLabel('메가트렌드1')).toBeChecked();
    expect(getCheckboxByLabel('메가트렌드2')).toBeChecked();
  });

  it('사업부 선택 중 메가트렌드를 체크해도 사업부 선택은 유지된다', async () => {
    const user = userEvent.setup();
    render(<SideFilter selectedCategoryId="KITCHEN_SOLUTION" />);

    await user.click(screen.getByRole('button', { name: '메가트렌드' }));
    await user.click(getCheckboxByLabel('메가트렌드1'));
    await user.click(screen.getByRole('button', { name: '사업부' }));

    expect(getCheckboxByLabel('키친솔루션사업부')).toBeChecked();
  });

  it('counts로 메가트렌드 id에 값을 주면 해당 항목에만 뱃지가 표시된다', async () => {
    const user = userEvent.setup();
    render(<SideFilter counts={{ 'megatrend-2': 3 }} />);

    await user.click(screen.getByRole('button', { name: '메가트렌드' }));

    expect(screen.getByText('+3')).toBeInTheDocument();
    expect(screen.getAllByText(/^\+/)).toHaveLength(1);
  });

  it('사이드바 토글 버튼은 렌더되고 클릭해도 탭·체크 상태에 변화가 없다', async () => {
    const user = userEvent.setup();
    render(<SideFilter />);

    const toggleButton = screen.getByRole('button', {
      name: '사이드바 토글',
    });
    expect(toggleButton.querySelector('svg')).toBeInTheDocument();

    await user.click(toggleButton);

    expect(screen.getByText('키친솔루션사업부')).toBeInTheDocument();
    expect(getCheckboxByLabel('키친솔루션사업부')).not.toBeChecked();
  });
});
