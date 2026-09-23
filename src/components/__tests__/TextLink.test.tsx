import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { TextLink } from '@/components/TextLink';

describe('TextLink', () => {
  it('기본 props로 렌더 시 text가 표시된 링크(role="link")에 href가 link 값으로 설정된다', () => {
    render(<TextLink text="자세히 보기" link="/detail" />);

    const link = screen.getByRole('link', { name: '자세히 보기' });
    expect(link).toHaveAttribute('href', '/detail');
  });

  it('text가 빈 문자열이면 링크의 텍스트 콘텐츠가 비어있다', () => {
    render(<TextLink text="" link="/detail" />);

    expect(screen.getByRole('link')).toHaveTextContent('');
  });

  it('className prop으로 전달한 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    render(
      <TextLink text="자세히 보기" link="/detail" className="custom-class" />
    );
    const link = screen.getByRole('link', { name: '자세히 보기' });

    expect(link).toHaveClass('custom-class');
    expect(link).toHaveClass('inline-flex');
  });

  it('onClick을 주면 클릭 시 페이지 이동 없이 onClick만 호출된다', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<TextLink text="자세히 보기" link="/detail" onClick={onClick} />);

    await user.click(screen.getByRole('link', { name: '자세히 보기' }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('link를 생략하면 href가 "#"로 채워진다', () => {
    render(<TextLink text="자세히 보기" />);

    expect(screen.getByRole('link', { name: '자세히 보기' })).toHaveAttribute(
      'href',
      '#'
    );
  });

  it('화살표 아이콘(svg)이 aria-hidden 속성과 함께 렌더된다', () => {
    render(<TextLink text="자세히 보기" link="/detail" />);
    const link = screen.getByRole('link', { name: '자세히 보기' });
    const icon = link.querySelector('svg');

    expect(icon).toBeInTheDocument();
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });
});
