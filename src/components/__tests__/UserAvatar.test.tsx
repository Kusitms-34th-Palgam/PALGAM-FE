import { render } from '@testing-library/react';
import { UserAvatar } from '@/components/UserAvatar';

describe('UserAvatar', () => {
  it('size prop 생략 시 기본값(M) 사이즈 클래스가 적용된다', () => {
    const { container } = render(<UserAvatar name="Ann" />);
    const avatar = container.firstElementChild as HTMLElement;

    expect(avatar).toHaveClass('size-10', 'border-[2.5px]', 'text-title-5');
  });

  it('size="S"이면 S 사이즈 클래스가 적용된다', () => {
    const { container } = render(<UserAvatar name="Ann" size="S" />);
    const avatar = container.firstElementChild as HTMLElement;

    expect(avatar).toHaveClass('size-8', 'border-2', 'text-caption-1');
  });

  it('size="L"이면 L 사이즈 클래스가 적용된다', () => {
    const { container } = render(<UserAvatar name="Ann" size="L" />);
    const avatar = container.firstElementChild as HTMLElement;

    expect(avatar).toHaveClass('size-20', 'border-4', 'text-[28px]');
  });

  it('이름의 첫 글자를 대문자로 변환해 렌더링한다', () => {
    const { container } = render(<UserAvatar name="kim" />);
    const avatar = container.firstElementChild as HTMLElement;

    expect(avatar).toHaveTextContent('K');
  });

  it('원형 아바타의 공통 레이아웃 클래스가 적용된다', () => {
    const { container } = render(<UserAvatar name="Ann" />);
    const avatar = container.firstElementChild as HTMLElement;

    expect(avatar).toHaveClass(
      'inline-flex',
      'items-center',
      'justify-center',
      'rounded-full'
    );
  });

  it('텍스트 색상은 흰색(foreground-normal-reverse)으로 고정된다', () => {
    const { container } = render(<UserAvatar name="Ann" />);
    const avatar = container.firstElementChild as HTMLElement;

    expect(avatar).toHaveClass('text-foreground-normal-reverse');
  });

  it('hover 시 테두리 색상만 바뀌고 배정된 배경색은 유지된다', () => {
    const { container } = render(<UserAvatar name="Ann" />);
    const avatar = container.firstElementChild as HTMLElement;

    expect(avatar).toHaveClass('hover:border-border-quanternary');
    expect(avatar).not.toHaveClass(
      'hover:bg-background-primary-strong',
      'hover:text-foreground-tetiary-lighter'
    );
    expect(avatar).toHaveClass('bg-background-primary');
  });

  it('이름 해시가 0번 색상에 대응하면 primary 배경 토큰 클래스가 배정된다', () => {
    const { container } = render(<UserAvatar name="Ann" />);
    const avatar = container.firstElementChild as HTMLElement;

    expect(avatar).toHaveClass('bg-background-primary');
  });

  it('이름 해시가 1번 색상에 대응하면 foreground-normal-lighter 배경 토큰 클래스가 배정된다', () => {
    const { container } = render(<UserAvatar name="Kim" />);
    const avatar = container.firstElementChild as HTMLElement;

    expect(avatar).toHaveClass('bg-foreground-normal-lighter');
  });

  it('동일한 이름은 다시 렌더링해도 같은 배경색 클래스를 유지한다', () => {
    const first = render(<UserAvatar name="Kim" />);
    const firstAvatar = first.container.firstElementChild as HTMLElement;
    const firstColorClass = Array.from(firstAvatar.classList).find((cls) =>
      cls.startsWith('bg-')
    );

    const second = render(<UserAvatar name="Kim" />);
    const secondAvatar = second.container.firstElementChild as HTMLElement;

    expect(secondAvatar).toHaveClass(firstColorClass as string);
  });

  it('className prop으로 전달한 커스텀 클래스가 병합된다', () => {
    const { container } = render(
      <UserAvatar name="Ann" className="custom-class" />
    );
    const avatar = container.firstElementChild as HTMLElement;

    expect(avatar).toHaveClass('custom-class');
  });

  it('빈 문자열 name이어도 크래시 없이 빈 텍스트로 렌더링한다', () => {
    const { container } = render(<UserAvatar name="" />);
    const avatar = container.firstElementChild as HTMLElement;

    expect(avatar).toHaveTextContent('');
  });

  it('공백 name은 공백 그대로 렌더링한다', () => {
    const { container } = render(<UserAvatar name=" " />);
    const avatar = container.firstElementChild as HTMLElement;

    expect(avatar.textContent).toBe(' ');
  });
});
