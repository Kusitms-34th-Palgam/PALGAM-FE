import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { SelectedItemCard } from '@/widgets/seed-pool/positioning/SelectedItemCard';

describe('SelectedItemCard', () => {
  it('title, hashtags, score가 그대로 렌더된다', () => {
    render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전', 'AI']}
        score={85}
      />
    );

    expect(screen.getByText('AI 냉장고')).toBeInTheDocument();
    expect(screen.getByText('#가전')).toBeInTheDocument();
    expect(screen.getByText('#AI')).toBeInTheDocument();
    expect(screen.getByText('85점')).toBeInTheDocument();
  });

  it('businessDivision 없이 showCheckbox 기본값이면 체크 아이콘이 노출된다', () => {
    const { container } = render(
      <SelectedItemCard title="AI 냉장고" hashtags={['가전']} score={85} />
    );

    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('businessDivision 없고 showCheckbox=false이면 체크 아이콘이 노출되지 않는다', () => {
    const { container } = render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        showCheckbox={false}
      />
    );

    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('property가 지정되면 showCheckbox=false를 전달해도 체크 아이콘이 노출된다', () => {
    const { container } = render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        businessDivision="KITCHEN_SOLUTION"
        showCheckbox={false}
      />
    );

    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('property가 지정되면 SingleBadge 텍스트가 노출된다', () => {
    render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        businessDivision="LIVING_SOLUTION"
      />
    );

    expect(screen.getByText('리빙솔루션사업부')).toBeInTheDocument();
  });

  it('property가 없으면 SingleBadge가 노출되지 않는다', () => {
    render(
      <SelectedItemCard title="AI 냉장고" hashtags={['가전']} score={85} />
    );

    expect(screen.queryByText('키친솔루션사업부')).not.toBeInTheDocument();
    expect(screen.queryByText('리빙솔루션사업부')).not.toBeInTheDocument();
    expect(screen.queryByText('빌트인/쿠킹사업부')).not.toBeInTheDocument();
    expect(screen.queryByText('부품솔루션사업부')).not.toBeInTheDocument();
  });

  it('property가 없으면 점수에 text-foreground-primary 클래스가 적용된다', () => {
    render(
      <SelectedItemCard title="AI 냉장고" hashtags={['가전']} score={85} />
    );

    expect(screen.getByText('85점')).toHaveClass('text-foreground-primary');
  });

  it('scoreColorDivision가 있으면 점수에 해당 property의 텍스트 색 클래스가 적용된다', () => {
    render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        scoreColorDivision="COMPONENT_SOLUTION"
      />
    );

    expect(screen.getByText('85점')).toHaveClass('text-foreground-blue');
  });

  it('property만 있고 scoreColorDivision가 없으면 점수는 기본 색 그대로다', () => {
    render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        businessDivision="COMPONENT_SOLUTION"
      />
    );

    expect(screen.getByText('85점')).toHaveClass('text-foreground-primary');
  });

  it('checked=true이면 체크 아이콘에 text-foreground-primary 클래스가 적용된다', () => {
    const { container } = render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        checked
      />
    );

    expect(container.querySelector('svg')).toHaveClass(
      'text-foreground-primary'
    );
  });

  it('checked=false이면 체크 아이콘에 text-foreground-tetiary 클래스가 적용된다', () => {
    const { container } = render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        checked={false}
      />
    );

    expect(container.querySelector('svg')).toHaveClass(
      'text-foreground-tetiary'
    );
  });

  it('selected=true이면 강조 배경이 적용되고 제목이 보조 색상으로 표시된다', () => {
    render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        selected
      />
    );

    expect(screen.getByText('AI 냉장고').closest('div.rounded')).toHaveClass(
      'bg-background-secondary'
    );
    expect(screen.getByText('AI 냉장고')).toHaveClass(
      'text-foreground-secondary'
    );
  });

  it('property가 있고 checked=false이면 제목과 해시태그가 비활성 색상으로 표시된다', () => {
    render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        businessDivision="KITCHEN_SOLUTION"
        checked={false}
      />
    );

    expect(screen.getByText('AI 냉장고')).toHaveClass(
      'text-foreground-secondary'
    );
    expect(screen.getByText('#가전').parentElement).toHaveClass(
      'text-foreground-tetiary'
    );
  });

  it('property가 있고 checked=true이면 제목과 해시태그가 기본 색상으로 표시된다', () => {
    render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        businessDivision="KITCHEN_SOLUTION"
        checked
      />
    );

    expect(screen.getByText('AI 냉장고')).toHaveClass('text-foreground-normal');
    expect(screen.getByText('#가전').parentElement).toHaveClass(
      'text-foreground-secondary-lighter'
    );
  });

  it('property가 없으면 checked=false여도 제목과 해시태그가 기본 색상으로 표시된다', () => {
    render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        checked={false}
      />
    );

    expect(screen.getByText('AI 냉장고')).toHaveClass('text-foreground-normal');
    expect(screen.getByText('#가전').parentElement).toHaveClass(
      'text-foreground-secondary-lighter'
    );
  });

  it('onClick이 없으면 div로 렌더되어 button 역할이 존재하지 않는다', () => {
    render(
      <SelectedItemCard title="AI 냉장고" hashtags={['가전']} score={85} />
    );

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('onClick이 있으면 button으로 렌더된다', () => {
    render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        onClick={() => {}}
      />
    );

    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('클릭하면 onClick 핸들러가 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        onClick={handleClick}
      />
    );

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('className prop 전달 시 wrapper에 해당 클래스가 포함된다', () => {
    render(
      <SelectedItemCard
        title="AI 냉장고"
        hashtags={['가전']}
        score={85}
        className="custom-class"
      />
    );

    expect(
      screen.getByText('AI 냉장고').closest('div.custom-class')
    ).toBeInTheDocument();
  });
});
