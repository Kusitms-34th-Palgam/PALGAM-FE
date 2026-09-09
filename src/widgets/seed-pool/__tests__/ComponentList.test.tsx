import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { ComponentList } from '@/widgets/seed-pool/ComponentList';

const baseProps = {
  property: '미래사업' as const,
  title: 'AI 냉장고',
  score: 85,
  hashtags: ['가전', 'AI'],
  source: '테크뉴스',
  date: '2026.09.01',
  url: 'https://example.com/article',
};

describe('ComponentList', () => {
  it('기본 props(title, score, hashtags, source, date)가 화면에 그대로 렌더된다', () => {
    render(<ComponentList {...baseProps} />);

    expect(screen.getByText('AI 냉장고')).toBeInTheDocument();
    expect(screen.getByText('85점')).toBeInTheDocument();
    expect(screen.getByText('가전')).toBeInTheDocument();
    expect(screen.getByText('AI')).toBeInTheDocument();
    expect(screen.getByText('테크뉴스')).toBeInTheDocument();
    expect(screen.getByText('2026.09.01')).toBeInTheDocument();
  });

  it('property에 해당하는 SingleBadge 텍스트가 렌더된다', () => {
    render(<ComponentList {...baseProps} property="혁신사업" />);

    expect(screen.getByText('혁신사업')).toBeInTheDocument();
  });

  it('url이 원문 보기 링크의 href로 연결되고 새 탭으로 열린다', () => {
    render(<ComponentList {...baseProps} />);

    const link = screen.getByRole('link', { name: /원문 보기/ });
    expect(link).toHaveAttribute('href', baseProps.url);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noreferrer');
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

  it('className prop 전달 시 wrapper에 해당 클래스가 포함된다', () => {
    render(<ComponentList {...baseProps} className="custom-class" />);

    expect(
      screen.getByText('AI 냉장고').closest('div.custom-class')
    ).toBeInTheDocument();
  });
});
