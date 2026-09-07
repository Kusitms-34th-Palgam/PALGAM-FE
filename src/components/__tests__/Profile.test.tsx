import { render } from '@testing-library/react';
import { Profile } from '@/components/Profile';

describe('Profile', () => {
  it('size prop 생략 시 기본값(M) 사이즈 클래스가 적용된다', () => {
    const { container } = render(<Profile name="Ann" />);
    const profile = container.firstElementChild as HTMLElement;

    expect(profile).toHaveClass('size-[32px]', 'text-title-5');
  });

  it('size="S"이면 S 사이즈 클래스가 적용된다', () => {
    const { container } = render(<Profile name="Ann" size="S" />);
    const profile = container.firstElementChild as HTMLElement;

    expect(profile).toHaveClass('size-[25px]', 'text-caption-1');
  });

  it('이름의 첫 글자를 대문자로 변환해 렌더링한다', () => {
    const { container } = render(<Profile name="kim" />);
    const profile = container.firstElementChild as HTMLElement;

    expect(profile).toHaveTextContent('K');
  });

  it('원형 아바타의 공통 레이아웃 클래스가 적용된다', () => {
    const { container } = render(<Profile name="Ann" />);
    const profile = container.firstElementChild as HTMLElement;

    expect(profile).toHaveClass(
      'inline-flex',
      'items-center',
      'justify-center',
      'rounded-full'
    );
  });

  it('텍스트 색상은 흰색(foreground-normal-reverse)으로 고정된다', () => {
    const { container } = render(<Profile name="Ann" />);
    const profile = container.firstElementChild as HTMLElement;

    expect(profile).toHaveClass('text-foreground-normal-reverse');
  });

  it('이름 해시가 0번 색상에 대응하면 primary 배경 토큰 클래스가 배정된다', () => {
    const { container } = render(<Profile name="Ann" />);
    const profile = container.firstElementChild as HTMLElement;

    expect(profile).toHaveClass('bg-background-primary');
  });

  it('이름 해시가 1번 색상에 대응하면 foreground-normal-lighter 배경 토큰 클래스가 배정된다', () => {
    const { container } = render(<Profile name="Kim" />);
    const profile = container.firstElementChild as HTMLElement;

    expect(profile).toHaveClass('bg-foreground-normal-lighter');
  });

  it('동일한 이름은 다시 렌더링해도 같은 배경색 클래스를 유지한다', () => {
    const first = render(<Profile name="Kim" />);
    const firstProfile = first.container.firstElementChild as HTMLElement;
    const firstColorClass = Array.from(firstProfile.classList).find((cls) =>
      cls.startsWith('bg-')
    );

    const second = render(<Profile name="Kim" />);
    const secondProfile = second.container.firstElementChild as HTMLElement;

    expect(secondProfile).toHaveClass(firstColorClass as string);
  });

  it('className prop으로 전달한 커스텀 클래스가 병합된다', () => {
    const { container } = render(
      <Profile name="Ann" className="custom-class" />
    );
    const profile = container.firstElementChild as HTMLElement;

    expect(profile).toHaveClass('custom-class');
  });

  it('빈 문자열 name이어도 크래시 없이 빈 텍스트로 렌더링한다', () => {
    const { container } = render(<Profile name="" />);
    const profile = container.firstElementChild as HTMLElement;

    expect(profile).toHaveTextContent('');
  });

  it('공백 name은 공백 그대로 렌더링한다', () => {
    const { container } = render(<Profile name=" " />);
    const profile = container.firstElementChild as HTMLElement;

    expect(profile.textContent).toBe(' ');
  });
});
