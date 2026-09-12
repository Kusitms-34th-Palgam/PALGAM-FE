import { render, screen } from '@testing-library/react';
import { MyProfilePopoverSubMenu } from '@/components/layout/MyProfilePopoverSubMenu';

describe('MyProfilePopoverSubMenu', () => {
  it('전달한 children이 정상적으로 렌더된다', () => {
    render(
      <MyProfilePopoverSubMenu>
        <span>메뉴 아이템</span>
      </MyProfilePopoverSubMenu>
    );

    expect(screen.getByText('메뉴 아이템')).toBeInTheDocument();
  });

  it('여러 개의 children이 모두 렌더된다', () => {
    render(
      <MyProfilePopoverSubMenu>
        <span>첫번째</span>
        <span>두번째</span>
      </MyProfilePopoverSubMenu>
    );

    expect(screen.getByText('첫번째')).toBeInTheDocument();
    expect(screen.getByText('두번째')).toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    const { container } = render(
      <MyProfilePopoverSubMenu className="custom-class">
        <span>메뉴 아이템</span>
      </MyProfilePopoverSubMenu>
    );

    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveClass('custom-class');
    expect(wrapper).toHaveClass('rounded');
  });

  it('className을 전달하지 않으면 기본 스타일 클래스만 적용된다', () => {
    const { container } = render(
      <MyProfilePopoverSubMenu>
        <span>메뉴 아이템</span>
      </MyProfilePopoverSubMenu>
    );

    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveClass('rounded');
    expect(wrapper).toHaveClass('flex');
  });
});
