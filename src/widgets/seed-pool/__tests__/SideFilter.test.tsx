import { render, screen, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { SideFilter } from '@/widgets/seed-pool/SideFilter';

const KITCHEN_CHILDREN = [
  '냉장고',
  '김치냉장고',
  '정수기',
  '식기세척기',
  '전자레인지',
  '인덕션',
  '광파오븐',
  '와인셀러',
  '기타',
];

function getCheckboxByLabel(label: string) {
  const outer = screen.getByText(label).parentElement
    ?.parentElement as HTMLElement;
  return within(outer).getByRole('checkbox');
}

/** 펼침 애니메이션을 위해 접힌 하위 품목도 DOM에는 남아있고 inert로 접근을 차단한다 */
function isCollapsed(label: string) {
  return screen.getByText(label).closest('[inert]') !== null;
}

describe('SideFilter', () => {
  it('초기 렌더 시 사업부(M) 항목만 보이고 하위 품목(S)은 전부 접혀 있다', () => {
    render(<SideFilter />);

    expect(screen.getByText('키친솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('리빙솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('빌트인/쿠킹사업부')).toBeInTheDocument();
    expect(screen.getByText('부품솔루션사업부')).toBeInTheDocument();
    KITCHEN_CHILDREN.forEach((label) => {
      expect(isCollapsed(label)).toBe(true);
    });
  });

  it('키친솔루션사업부 텍스트 클릭 시 하위 9개 품목이 모두 펼쳐진다', async () => {
    const user = userEvent.setup();
    render(<SideFilter />);

    await user.click(screen.getByText('키친솔루션사업부'));

    KITCHEN_CHILDREN.forEach((label) => {
      expect(isCollapsed(label)).toBe(false);
    });
  });

  it('펼쳐진 상태에서 다시 클릭하면 하위 품목이 다시 접힌다', async () => {
    const user = userEvent.setup();
    render(<SideFilter />);

    await user.click(screen.getByText('키친솔루션사업부'));
    await user.click(screen.getByText('키친솔루션사업부'));

    KITCHEN_CHILDREN.forEach((label) => {
      expect(isCollapsed(label)).toBe(true);
    });
  });

  it('키친솔루션사업부 M 체크박스를 체크하면 하위 9개 품목이 모두 체크된다', async () => {
    const user = userEvent.setup();
    render(<SideFilter />);

    await user.click(getCheckboxByLabel('키친솔루션사업부'));
    await user.click(screen.getByText('키친솔루션사업부'));

    KITCHEN_CHILDREN.forEach((label) => {
      expect(getCheckboxByLabel(label)).toBeChecked();
    });
  });

  it('하위 품목 전체 체크 후 하나를 해제하면 상위 M은 해제되고 나머지 하위 품목은 체크 상태를 유지한다', async () => {
    const user = userEvent.setup();
    render(<SideFilter />);

    await user.click(screen.getByText('키친솔루션사업부'));
    await user.click(getCheckboxByLabel('키친솔루션사업부'));
    await user.click(getCheckboxByLabel('냉장고'));

    expect(getCheckboxByLabel('키친솔루션사업부')).not.toBeChecked();
    expect(getCheckboxByLabel('냉장고')).not.toBeChecked();
    KITCHEN_CHILDREN.filter((label) => label !== '냉장고').forEach((label) => {
      expect(getCheckboxByLabel(label)).toBeChecked();
    });
  });

  it('하위 항목이 없는 리빙솔루션사업부의 체크박스는 자기 자신 상태만 독립적으로 토글된다', async () => {
    const user = userEvent.setup();
    render(<SideFilter />);

    await user.click(getCheckboxByLabel('리빙솔루션사업부'));

    expect(getCheckboxByLabel('리빙솔루션사업부')).toBeChecked();
    expect(getCheckboxByLabel('빌트인/쿠킹사업부')).not.toBeChecked();
    expect(getCheckboxByLabel('부품솔루션사업부')).not.toBeChecked();
  });

  it('다른 사업부를 선택하면 이전 사업부 선택이 해제된다 (사업부 단일 선택)', async () => {
    const user = userEvent.setup();
    render(<SideFilter />);

    await user.click(getCheckboxByLabel('키친솔루션사업부'));
    await user.click(getCheckboxByLabel('리빙솔루션사업부'));

    expect(getCheckboxByLabel('리빙솔루션사업부')).toBeChecked();
    KITCHEN_CHILDREN.forEach((label) => {
      expect(getCheckboxByLabel(label)).not.toBeChecked();
    });
  });

  it('하위 품목 선택 중 다른 사업부를 켜면 하위 품목 선택도 비워진다', async () => {
    const user = userEvent.setup();
    const handleSelectedIdsChange = vi.fn();
    render(<SideFilter onSelectedIdsChange={handleSelectedIdsChange} />);

    await user.click(screen.getByText('키친솔루션사업부'));
    await user.click(getCheckboxByLabel('냉장고'));
    await user.click(getCheckboxByLabel('리빙솔루션사업부'));

    expect(handleSelectedIdsChange).toHaveBeenLastCalledWith([
      'living-solution',
    ]);
  });

  it('counts로 특정 품목 id에 값을 주면 해당 품목에만 뱃지가 표시된다', async () => {
    const user = userEvent.setup();
    render(<SideFilter counts={{ 'kitchen-solution-fridge': 3 }} />);

    await user.click(screen.getByText('키친솔루션사업부'));

    expect(screen.getByText('+3')).toBeInTheDocument();
    expect(screen.getAllByText(/^\+/)).toHaveLength(1);
  });

  it('사이드바 토글 버튼은 렌더되고 클릭해도 카테고리·체크 상태에 변화가 없다', async () => {
    const user = userEvent.setup();
    render(<SideFilter />);

    const toggleButton = screen.getByRole('button', {
      name: '사이드바 토글',
    });
    expect(toggleButton.querySelector('svg')).toBeInTheDocument();

    await user.click(toggleButton);

    KITCHEN_CHILDREN.forEach((label) => {
      expect(isCollapsed(label)).toBe(true);
    });
    expect(getCheckboxByLabel('키친솔루션사업부')).not.toBeChecked();
  });

  it('체크 상태가 바뀔 때마다 onSelectedIdsChange가 선택된 id 목록과 함께 호출된다', async () => {
    const user = userEvent.setup();
    const handleSelectedIdsChange = vi.fn();
    render(<SideFilter onSelectedIdsChange={handleSelectedIdsChange} />);

    await user.click(getCheckboxByLabel('리빙솔루션사업부'));

    expect(handleSelectedIdsChange).toHaveBeenLastCalledWith([
      'living-solution',
    ]);
  });
});
