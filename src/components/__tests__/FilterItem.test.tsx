import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { FilterItem } from '@/components/FilterItem';

describe('FilterItem', () => {
  it('text 텍스트가 그대로 렌더된다', () => {
    render(<FilterItem text="전자레인지" />);

    expect(screen.getByText('전자레인지')).toBeInTheDocument();
  });

  it('size="S"이고 count가 주어지면 +count 뱃지가 렌더된다', () => {
    render(<FilterItem text="전자레인지" size="S" count={3} />);

    expect(screen.getByText('+3')).toBeInTheDocument();
  });

  it('size="S"이고 count가 없으면 뱃지가 렌더되지 않는다', () => {
    render(<FilterItem text="전자레인지" size="S" />);

    expect(screen.queryByText(/^\+/)).not.toBeInTheDocument();
  });

  it('size="M"일 때는 count가 주어져도 뱃지 대신 chevron 아이콘이 렌더된다', () => {
    const { container } = render(
      <FilterItem text="전자레인지" size="M" count={3} />
    );

    expect(screen.queryByText('+3')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('selected=true일 때 최상위 div에 선택 배경 클래스가 적용된다', () => {
    const { container } = render(<FilterItem text="전자레인지" selected />);
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('bg-background-secondary');
  });

  it('selected=false(default)일 때 최상위 div에 normal 배경 클래스가 적용된다', () => {
    const { container } = render(<FilterItem text="전자레인지" />);
    const outer = container.firstElementChild as HTMLElement;
    const classes = outer.className.split(' ');

    expect(classes).toContain('bg-background-normal');
    expect(classes).not.toContain('bg-background-secondary');
    expect(classes).toContain('hover:bg-background-secondary');
  });

  it('size="S"일 때 selected 여부에 따라 텍스트 클래스가 달라진다', () => {
    const { rerender } = render(
      <FilterItem text="전자레인지" size="S" selected />
    );

    expect(screen.getByText('전자레인지').className).toContain('text-title-6');

    rerender(<FilterItem text="전자레인지" size="S" selected={false} />);

    expect(screen.getByText('전자레인지').className).toContain('text-body-4');
  });

  it('props 생략 시 기본값(size=M, selected=false) 조합으로 렌더된다', () => {
    const { container } = render(<FilterItem text="전자레인지" />);

    expect(screen.getByText('전자레인지').className).toContain('text-title-5');
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 최상위 div에 병합된다', () => {
    const { container } = render(
      <FilterItem text="전자레인지" className="custom-class" />
    );
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('custom-class');
  });

  it('체크박스 클릭 시 onSelectedChange가 반전된 selected 값과 함께 정확히 1번 호출된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <FilterItem
        text="전자레인지"
        selected={false}
        onSelectedChange={handleChange}
      />
    );

    await user.click(screen.getByRole('checkbox'));

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('size="S"일 때 텍스트 영역 클릭 시 onSelectedChange가 반전된 selected 값과 함께 정확히 1번 호출된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <FilterItem
        text="전자레인지"
        size="S"
        selected={false}
        onSelectedChange={handleChange}
      />
    );

    await user.click(screen.getByText('전자레인지'));

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('size="M"일 때 텍스트 영역 클릭은 onSelectedChange를 호출하지 않고 onExpandedChange를 반전된 값과 함께 호출한다', async () => {
    const user = userEvent.setup();
    const handleSelectedChange = vi.fn();
    const handleExpandedChange = vi.fn();
    render(
      <FilterItem
        text="전자레인지"
        size="M"
        selected={false}
        expanded={false}
        onSelectedChange={handleSelectedChange}
        onExpandedChange={handleExpandedChange}
      />
    );

    await user.click(screen.getByText('전자레인지'));

    expect(handleSelectedChange).not.toHaveBeenCalled();
    expect(handleExpandedChange).toHaveBeenCalledTimes(1);
    expect(handleExpandedChange).toHaveBeenCalledWith(true);
  });

  it('size="M"이고 onExpandedChange가 없을 때 텍스트를 클릭해도 에러 없이 동작한다', async () => {
    const user = userEvent.setup();
    render(<FilterItem text="전자레인지" size="M" />);

    await expect(
      user.click(screen.getByText('전자레인지'))
    ).resolves.not.toThrow();
  });

  it('expanded 여부에 따라 chevron 아이콘이 바뀐다', () => {
    const { container, rerender } = render(
      <FilterItem text="전자레인지" size="M" expanded={false} />
    );
    const collapsedPath = container
      .querySelector('svg path')
      ?.getAttribute('d');

    rerender(<FilterItem text="전자레인지" size="M" expanded />);
    const expandedPath = container.querySelector('svg path')?.getAttribute('d');

    expect(collapsedPath).toBeTruthy();
    expect(expandedPath).toBeTruthy();
    expect(expandedPath).not.toBe(collapsedPath);
  });
});
