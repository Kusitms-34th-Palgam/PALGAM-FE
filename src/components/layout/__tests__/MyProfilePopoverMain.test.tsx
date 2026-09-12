import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { MyProfilePopoverMain } from '@/components/layout/MyProfilePopoverMain';

const user = { name: '김상호', department: '가전사업부' };

describe('MyProfilePopoverMain', () => {
  it('user의 name, department, "님" 텍스트가 정상적으로 렌더된다', () => {
    render(<MyProfilePopoverMain user={user} />);

    expect(screen.getByText(user.name)).toBeInTheDocument();
    expect(screen.getAllByText(user.department).length).toBeGreaterThan(0);
    expect(screen.getByText('님')).toBeInTheDocument();
  });

  it('사업부 변경 항목에 rightText로 department가 표시된다', () => {
    render(<MyProfilePopoverMain user={user} />);

    const changeDepartmentButton = screen.getByRole('button', {
      name: /사업부 변경/,
    });

    expect(changeDepartmentButton).toHaveTextContent(user.department);
  });

  it('사업부 변경 클릭 시 onChangeDepartmentClick이 정확히 1번 호출된다', async () => {
    const userEventInstance = userEvent.setup();
    const handleChangeDepartmentClick = vi.fn();
    render(
      <MyProfilePopoverMain
        user={user}
        onChangeDepartmentClick={handleChangeDepartmentClick}
      />
    );

    await userEventInstance.click(
      screen.getByRole('button', { name: /사업부 변경/ })
    );

    expect(handleChangeDepartmentClick).toHaveBeenCalledTimes(1);
  });

  it('로그아웃 클릭 시 onLogoutClick이 정확히 1번 호출된다', async () => {
    const userEventInstance = userEvent.setup();
    const handleLogoutClick = vi.fn();
    render(
      <MyProfilePopoverMain user={user} onLogoutClick={handleLogoutClick} />
    );

    await userEventInstance.click(
      screen.getByRole('button', { name: /로그아웃/ })
    );

    expect(handleLogoutClick).toHaveBeenCalledTimes(1);
  });

  it('className prop으로 전달한 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    const { container } = render(
      <MyProfilePopoverMain user={user} className="custom-class" />
    );

    const root = container.firstElementChild;
    expect(root).toHaveClass('custom-class');
    expect(root).toHaveClass('rounded');
  });

  it('사업부 변경, 로그아웃 아이콘 svg가 각각 정상적으로 렌더된다', () => {
    const { container } = render(<MyProfilePopoverMain user={user} />);

    expect(container.querySelectorAll('svg').length).toBeGreaterThanOrEqual(2);
  });
});
