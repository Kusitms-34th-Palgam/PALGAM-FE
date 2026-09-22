import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import type { Megatrend } from '@/types/megatrend/megatrend';
import { SideFilter } from '@/widgets/seed-pool/SideFilter';

const MEGATRENDS: Megatrend[] = [
  { id: 1, name: '메가트렌드1' },
  { id: 2, name: '메가트렌드2' },
  { id: 3, name: '메가트렌드3' },
];

function getCheckboxByLabel(label: string) {
  return screen.getByRole('checkbox', { name: label });
}

describe('SideFilter', () => {
  it('초기 렌더 시 사업부 탭이 열려 있고 아무것도 체크되지 않아 사업부 목록만 보인다', () => {
    render(<SideFilter megatrends={MEGATRENDS} />);

    expect(screen.queryAllByRole('checkbox', { checked: true })).toHaveLength(
      0
    );
    expect(screen.getByText('키친솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('리빙솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('빌트인/쿠킹사업부')).toBeInTheDocument();
    expect(screen.getByText('부품솔루션사업부')).toBeInTheDocument();
    expect(screen.queryByText('메가트렌드1')).not.toBeInTheDocument();
  });

  it('메가트렌드 탭을 클릭하면 사업부 목록은 사라지고 메가트렌드 목록이 보인다', async () => {
    const user = userEvent.setup();
    render(<SideFilter megatrends={MEGATRENDS} />);

    await user.click(screen.getByRole('button', { name: '메가트렌드' }));

    expect(screen.getByText('메가트렌드1')).toBeInTheDocument();
    expect(screen.getByText('메가트렌드3')).toBeInTheDocument();
    expect(screen.queryByText('키친솔루션사업부')).not.toBeInTheDocument();
  });

  it('selectedCategoryId에 해당하는 사업부만 체크되어 보인다', () => {
    render(
      <SideFilter
        megatrends={MEGATRENDS}
        selectedCategoryId="LIVING_SOLUTION"
      />
    );

    expect(getCheckboxByLabel('리빙솔루션사업부')).toBeChecked();
    expect(getCheckboxByLabel('키친솔루션사업부')).not.toBeChecked();
  });

  it('사업부를 체크하면 onCategoryChange가 해당 id로, 체크된 사업부를 다시 누르면 undefined로 호출된다', async () => {
    const user = userEvent.setup();
    const handleCategoryChange = vi.fn();
    const { rerender } = render(
      <SideFilter
        megatrends={MEGATRENDS}
        onCategoryChange={handleCategoryChange}
      />
    );

    await user.click(getCheckboxByLabel('키친솔루션사업부'));
    expect(handleCategoryChange).toHaveBeenLastCalledWith('KITCHEN_SOLUTION');

    rerender(
      <SideFilter
        megatrends={MEGATRENDS}
        selectedCategoryId="KITCHEN_SOLUTION"
        onCategoryChange={handleCategoryChange}
      />
    );
    await user.click(getCheckboxByLabel('키친솔루션사업부'));
    expect(handleCategoryChange).toHaveBeenLastCalledWith(undefined);
  });

  it('selectedMegatrendId에 해당하는 메가트렌드만 체크되어 보인다', async () => {
    const user = userEvent.setup();
    render(<SideFilter megatrends={MEGATRENDS} selectedMegatrendId="2" />);
    await user.click(screen.getByRole('button', { name: '메가트렌드' }));

    expect(getCheckboxByLabel('메가트렌드2')).toBeChecked();
    expect(getCheckboxByLabel('메가트렌드1')).not.toBeChecked();
  });

  it('메가트렌드를 체크하면 onMegatrendChange가 해당 id로, 체크된 항목을 다시 누르면 undefined로 호출된다', async () => {
    const user = userEvent.setup();
    const handleMegatrendChange = vi.fn();
    const { rerender } = render(
      <SideFilter
        megatrends={MEGATRENDS}
        onMegatrendChange={handleMegatrendChange}
      />
    );
    await user.click(screen.getByRole('button', { name: '메가트렌드' }));

    await user.click(getCheckboxByLabel('메가트렌드1'));
    expect(handleMegatrendChange).toHaveBeenLastCalledWith('1');

    rerender(
      <SideFilter
        megatrends={MEGATRENDS}
        selectedMegatrendId="1"
        onMegatrendChange={handleMegatrendChange}
      />
    );
    await user.click(getCheckboxByLabel('메가트렌드1'));
    expect(handleMegatrendChange).toHaveBeenLastCalledWith(undefined);
  });

  it('다른 탭으로 전환하면 이전 탭의 선택이 해제 요청된다', async () => {
    const user = userEvent.setup();
    const handleCategoryChange = vi.fn();
    const handleMegatrendChange = vi.fn();
    const { rerender } = render(
      <SideFilter
        megatrends={MEGATRENDS}
        selectedCategoryId="KITCHEN_SOLUTION"
        onCategoryChange={handleCategoryChange}
        onMegatrendChange={handleMegatrendChange}
      />
    );

    await user.click(screen.getByRole('button', { name: '메가트렌드' }));
    expect(handleCategoryChange).toHaveBeenLastCalledWith(undefined);
    expect(handleMegatrendChange).not.toHaveBeenCalled();

    rerender(
      <SideFilter
        megatrends={MEGATRENDS}
        selectedMegatrendId="1"
        onCategoryChange={handleCategoryChange}
        onMegatrendChange={handleMegatrendChange}
      />
    );
    await user.click(screen.getByRole('button', { name: '사업부' }));
    expect(handleMegatrendChange).toHaveBeenLastCalledWith(undefined);
  });

  it('선택이 없을 때 탭을 전환해도 해제 요청은 발생하지 않는다', async () => {
    const user = userEvent.setup();
    const handleCategoryChange = vi.fn();
    const handleMegatrendChange = vi.fn();
    render(
      <SideFilter
        megatrends={MEGATRENDS}
        onCategoryChange={handleCategoryChange}
        onMegatrendChange={handleMegatrendChange}
      />
    );

    await user.click(screen.getByRole('button', { name: '메가트렌드' }));
    await user.click(screen.getByRole('button', { name: '사업부' }));

    expect(handleCategoryChange).not.toHaveBeenCalled();
    expect(handleMegatrendChange).not.toHaveBeenCalled();
  });

  it('counts로 메가트렌드 id에 값을 주면 해당 항목에만 뱃지가 표시된다', async () => {
    const user = userEvent.setup();
    render(<SideFilter megatrends={MEGATRENDS} counts={{ '2': 3 }} />);

    await user.click(screen.getByRole('button', { name: '메가트렌드' }));

    expect(screen.getByText('+3')).toBeInTheDocument();
    expect(screen.getAllByText(/^\+/)).toHaveLength(1);
  });

  describe('사이드바 접기/펼치기', () => {
    it('초기 렌더 시 펼쳐진 상태로 목록이 보이고 사이드바 접기 버튼이 있다', () => {
      render(<SideFilter megatrends={MEGATRENDS} />);

      expect(
        screen.getByRole('button', { name: '사이드바 접기' })
      ).toBeInTheDocument();
      expect(
        screen.queryByRole('button', { name: '사이드바 펼치기' })
      ).not.toBeInTheDocument();
      expect(screen.getByText('키친솔루션사업부')).toBeInTheDocument();
    });

    it('사이드바 접기 버튼을 클릭하면 목록이 사라지고 사이드바 펼치기 버튼만 남는다', async () => {
      const user = userEvent.setup();
      render(<SideFilter megatrends={MEGATRENDS} />);

      await user.click(screen.getByRole('button', { name: '사이드바 접기' }));

      expect(
        screen.getByRole('button', { name: '사이드바 펼치기' })
      ).toBeInTheDocument();
      expect(screen.queryByText('키친솔루션사업부')).not.toBeInTheDocument();
      expect(
        screen.queryByRole('button', { name: '사업부' })
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole('button', { name: '메가트렌드' })
      ).not.toBeInTheDocument();
    });

    it('사이드바 펼치기 버튼을 클릭하면 이전에 보던 탭·체크 상태 그대로 다시 펼쳐진다', async () => {
      const user = userEvent.setup();
      render(
        <SideFilter
          megatrends={MEGATRENDS}
          selectedCategoryId="KITCHEN_SOLUTION"
        />
      );

      await user.click(screen.getByRole('button', { name: '사이드바 접기' }));
      await user.click(screen.getByRole('button', { name: '사이드바 펼치기' }));

      expect(getCheckboxByLabel('키친솔루션사업부')).toBeChecked();
    });
  });

  it('선택된 사업부·메가트렌드가 있으면 탭을 누르지 않아도 그 탭의 목록이 열려 있다', () => {
    const { unmount } = render(
      <SideFilter
        megatrends={MEGATRENDS}
        selectedCategoryId="KITCHEN_SOLUTION"
      />
    );
    expect(getCheckboxByLabel('키친솔루션사업부')).toBeChecked();
    unmount();

    render(<SideFilter megatrends={MEGATRENDS} selectedMegatrendId="3" />);
    expect(getCheckboxByLabel('메가트렌드3')).toBeChecked();
  });

  it('선택이 다른 탭의 항목으로 바뀌면(뒤로가기 등) 그 탭으로 따라가고, 선택이 해제되면 보던 탭을 유지한다', () => {
    const { rerender } = render(
      <SideFilter
        megatrends={MEGATRENDS}
        selectedCategoryId="KITCHEN_SOLUTION"
      />
    );

    rerender(<SideFilter megatrends={MEGATRENDS} selectedMegatrendId="1" />);
    expect(getCheckboxByLabel('메가트렌드1')).toBeChecked();

    rerender(<SideFilter megatrends={MEGATRENDS} />);
    expect(getCheckboxByLabel('메가트렌드1')).not.toBeChecked();
    expect(screen.queryByText('키친솔루션사업부')).not.toBeInTheDocument();
  });

  it('isLoading이면 메가트렌드 항목 대신 스켈레톤이 보이고 실패 문구는 보이지 않는다', async () => {
    const user = userEvent.setup();
    render(<SideFilter megatrends={MEGATRENDS} isLoading />);

    await user.click(screen.getByRole('button', { name: '메가트렌드' }));

    expect(screen.queryByText('메가트렌드1')).not.toBeInTheDocument();
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
    expect(screen.queryByText('불러오지 못했습니다')).not.toBeInTheDocument();
  });

  it('isError이면 메가트렌드 탭에 불러오지 못했다는 문구만 보인다', async () => {
    const user = userEvent.setup();
    render(<SideFilter isError />);

    await user.click(screen.getByRole('button', { name: '메가트렌드' }));

    expect(screen.getByText('불러오지 못했습니다')).toBeInTheDocument();
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  });

  it('isError여도 사업부 탭에는 실패 문구가 보이지 않는다', () => {
    render(<SideFilter isError />);

    expect(screen.queryByText('불러오지 못했습니다')).not.toBeInTheDocument();
  });
});
