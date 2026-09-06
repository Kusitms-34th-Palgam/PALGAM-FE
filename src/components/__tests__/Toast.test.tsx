import { render, screen } from '@testing-library/react';
import { Toast } from '@/components/Toast';

describe('Toast', () => {
  it('text만 전달(기본 props)하면 텍스트가 렌더되고 url이 없으므로 버튼은 렌더되지 않는다', () => {
    render(<Toast text="저장되었습니다" />);

    expect(screen.getByText('저장되었습니다')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('url이 없으면 버튼이 렌더되지 않는다', () => {
    render(<Toast text="알림" />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('url이 있으면 버튼이 렌더되고 href가 전달한 url과 정확히 일치한다', () => {
    render(<Toast text="알림" url="/detail/1" />);
    const link = screen.getByRole('link');

    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/detail/1');
  });

  it('url이 있고 buttonText를 지정하지 않으면 기본값 "이동"이 버튼에 렌더된다', () => {
    render(<Toast text="알림" url="/detail/1" />);

    expect(screen.getByRole('link')).toHaveTextContent('이동');
  });

  it('url이 있고 buttonText를 커스텀 지정하면 해당 텍스트가 버튼에 렌더된다', () => {
    render(<Toast text="알림" url="/detail/1" buttonText="확인하기" />);

    expect(screen.getByRole('link')).toHaveTextContent('확인하기');
  });

  it('showLeftIcon={false}이면 좌측 아이콘이 렌더되지 않는다', () => {
    const { container } = render(<Toast text="알림" showLeftIcon={false} />);

    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('showLeftIcon=true(기본) + url 없음이면 컨테이너 클래스에 gap-1.5 px-5 py-3이 포함된다', () => {
    const { container } = render(<Toast text="알림" />);
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('gap-1.5');
    expect(outer.className).toContain('px-5');
    expect(outer.className).toContain('py-3');
  });

  it('showLeftIcon=true + url 있음이면 컨테이너는 px-3 py-2이고, 아이콘·텍스트 간격은 자식 margin으로 처리된다', () => {
    const { container } = render(<Toast text="알림" url="/detail/1" />);
    const outer = container.firstElementChild as HTMLElement;
    const icon = container.querySelector('svg') as SVGElement;

    expect(outer).toHaveClass('px-3', 'py-2');
    expect(outer).not.toHaveClass('gap-5');
    expect(outer).not.toHaveClass('gap-1.5');
    expect(icon.getAttribute('class')).toContain('mr-1.5');
    expect(container.querySelector('p')).toHaveClass('mr-5');
  });

  it('기본 아이콘(WavyCheckM)은 다색 파이프라인이라 currentColor가 아닌 색이 그대로 남는다', () => {
    const { container } = render(<Toast text="알림" />);
    const paths = [...container.querySelectorAll('svg path')];
    const hasFixedColor = paths.some((p) => {
      const color = p.getAttribute('stroke') ?? p.getAttribute('fill');
      return color != null && color !== 'currentColor';
    });

    expect(hasFixedColor).toBe(true);
  });

  it('showLeftIcon=false + url 없음이면 컨테이너 클래스에 gap-5 px-5 py-3이 포함된다', () => {
    const { container } = render(<Toast text="알림" showLeftIcon={false} />);
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('gap-5');
    expect(outer.className).toContain('px-5');
    expect(outer.className).toContain('py-3');
  });

  it('showLeftIcon=false + url 있음이면 컨테이너 클래스에 gap-5 py-2 pr-2 pl-5가 포함된다', () => {
    const { container } = render(
      <Toast text="알림" url="/detail/1" showLeftIcon={false} />
    );
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('gap-5');
    expect(outer.className).toContain('py-2');
    expect(outer.className).toContain('pr-2');
    expect(outer.className).toContain('pl-5');
  });

  it('className prop을 전달하면 최상위 컨테이너 클래스에 병합된다', () => {
    const { container } = render(
      <Toast text="알림" className="custom-class" />
    );
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('custom-class');
  });
});
