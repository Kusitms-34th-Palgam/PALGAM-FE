import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { ComponentList } from '@/widgets/seed-pool/ComponentList';

const baseProps = {
  businessDivision: 'KITCHEN_SOLUTION' as const,
  title: 'AI 냉장고',
  score: 85,
  hashtags: ['가전', 'AI'],
  date: '2026.09.01',
};

describe('ComponentList', () => {
  it('기본 props(title, score, hashtags, date)가 화면에 그대로 렌더된다', () => {
    render(<ComponentList {...baseProps} />);

    expect(screen.getByText('AI 냉장고')).toBeInTheDocument();
    expect(screen.getByText('85점')).toBeInTheDocument();
    expect(screen.getByText('가전')).toBeInTheDocument();
    expect(screen.getByText('AI')).toBeInTheDocument();
    expect(screen.getByText('2026.09.01')).toBeInTheDocument();
  });

  it('property에 해당하는 SingleBadge 텍스트가 렌더된다', () => {
    render(<ComponentList {...baseProps} businessDivision="LIVING_SOLUTION" />);

    expect(screen.getByText('리빙솔루션사업부')).toBeInTheDocument();
  });

  it('select 기본값(false)이면 체크박스가 렌더되지 않는다', () => {
    render(<ComponentList {...baseProps} />);

    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  });

  it('select=true이면 체크박스가 렌더된다', () => {
    render(<ComponentList {...baseProps} select />);

    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  it('select=true, checked=true이면 wrapper에 bg-background-secondary 클래스가 적용된다', () => {
    render(<ComponentList {...baseProps} select checked />);

    expect(screen.getByText('AI 냉장고').closest('div.border-b')).toHaveClass(
      'bg-background-secondary'
    );
  });

  it('select=true, checked=false이면 wrapper에 bg-background-normal 클래스가 적용된다', () => {
    render(<ComponentList {...baseProps} select checked={false} />);

    expect(screen.getByText('AI 냉장고').closest('div.border-b')).toHaveClass(
      'bg-background-normal'
    );
  });

  it('selected=true이면 select 모드가 아니어도 wrapper에 bg-background-secondary 클래스가 적용된다', () => {
    render(<ComponentList {...baseProps} selected />);

    expect(screen.getByText('AI 냉장고').closest('div.border-b')).toHaveClass(
      'bg-background-secondary'
    );
  });

  it('select=false이면 checked=true를 전달해도 wrapper에 bg-background-normal 클래스가 유지된다', () => {
    render(<ComponentList {...baseProps} select={false} checked />);

    expect(screen.getByText('AI 냉장고').closest('div.border-b')).toHaveClass(
      'bg-background-normal'
    );
  });

  it('select=true 상태에서 체크박스를 클릭하면 onCheckedChange 핸들러가 호출된다', async () => {
    const user = userEvent.setup();
    const handleCheckedChange = vi.fn();
    render(
      <ComponentList
        {...baseProps}
        select
        onCheckedChange={handleCheckedChange}
      />
    );

    await user.click(screen.getByRole('checkbox'));

    expect(handleCheckedChange).toHaveBeenCalledTimes(1);
    expect(handleCheckedChange).toHaveBeenCalledWith(true);
  });

  it('hashtags가 빈 배열이면 해시태그 영역이 비어있고 에러 없이 렌더된다', () => {
    render(<ComponentList {...baseProps} hashtags={[]} />);

    expect(screen.queryByText('#')).not.toBeInTheDocument();
    expect(screen.getByText('AI 냉장고')).toBeInTheDocument();
  });

  it('score=0이면 0점이 렌더된다', () => {
    render(<ComponentList {...baseProps} score={0} />);

    expect(screen.getByText('0점')).toBeInTheDocument();
  });

  it('소수 점수는 반올림하지 않고 소수점을 버려 표시한다', () => {
    render(<ComponentList {...baseProps} score={72.92} />);

    expect(screen.getByText('72점')).toBeInTheDocument();
  });

  it('score=null이면 미산출이 렌더된다', () => {
    render(<ComponentList {...baseProps} score={null} />);

    expect(screen.getByText('미산출')).toBeInTheDocument();
  });

  it('className prop 전달 시 wrapper에 해당 클래스가 포함된다', () => {
    render(<ComponentList {...baseProps} className="custom-class" />);

    expect(
      screen.getByText('AI 냉장고').closest('div.custom-class')
    ).toBeInTheDocument();
  });

  it('select=false 상태에서 행을 클릭하면 onClick 핸들러가 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<ComponentList {...baseProps} onClick={handleClick} />);

    await user.click(screen.getByText('AI 냉장고'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('select=false이고 onClick이 있으면 행이 button 역할로 렌더되어 Enter 키로도 열 수 있다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<ComponentList {...baseProps} onClick={handleClick} />);

    screen.getByRole('button').focus();
    await user.keyboard('{Enter}');

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('select=false이고 onClick이 있을 때 행에 마우스를 올리면 onMouseEnter가 호출된다', async () => {
    const user = userEvent.setup();
    const handleMouseEnter = vi.fn();
    render(
      <ComponentList
        {...baseProps}
        onClick={vi.fn()}
        onMouseEnter={handleMouseEnter}
      />
    );

    await user.hover(screen.getByRole('button'));

    expect(handleMouseEnter).toHaveBeenCalledTimes(1);
  });

  it('select=true 상태에서 행을 클릭하면 onClick이 아니라 onCheckedChange가 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    const handleCheckedChange = vi.fn();
    render(
      <ComponentList
        {...baseProps}
        select
        onClick={handleClick}
        onCheckedChange={handleCheckedChange}
      />
    );

    await user.click(screen.getByText('AI 냉장고'));

    expect(handleClick).not.toHaveBeenCalled();
    expect(handleCheckedChange).toHaveBeenCalledTimes(1);
  });
});
