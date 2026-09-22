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

  it('최초 렌더 시 사업부 변경 서브메뉴가 보이지 않는다', () => {
    render(<MyProfilePopoverMain user={user} />);

    expect(screen.queryByText('리빙솔루션사업부')).not.toBeInTheDocument();
  });

  it('사업부 변경 버튼 클릭 시 서브메뉴가 나타나고 4개 사업부 옵션이 모두 보인다', async () => {
    const userEventInstance = userEvent.setup();
    render(<MyProfilePopoverMain user={user} />);

    await userEventInstance.click(
      screen.getByRole('button', { name: /사업부 변경/ })
    );

    expect(screen.getByText('키친솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('리빙솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('빌트인/쿠킹사업부')).toBeInTheDocument();
    expect(screen.getByText('부품솔루션사업부')).toBeInTheDocument();
  });

  it('서브메뉴가 열린 상태에서 사업부 변경 버튼을 다시 클릭하면 서브메뉴가 사라진다', async () => {
    const userEventInstance = userEvent.setup();
    render(<MyProfilePopoverMain user={user} />);
    const changeDepartmentButton = screen.getByRole('button', {
      name: /사업부 변경/,
    });

    await userEventInstance.click(changeDepartmentButton);
    await userEventInstance.click(changeDepartmentButton);

    expect(screen.queryByText('리빙솔루션사업부')).not.toBeInTheDocument();
  });

  it('서브메뉴가 열린 상태에서 서브메뉴 바깥을 클릭하면 서브메뉴만 사라지고 로그아웃 버튼은 그대로 남아있다', async () => {
    const userEventInstance = userEvent.setup();
    render(<MyProfilePopoverMain user={user} />);

    await userEventInstance.click(
      screen.getByRole('button', { name: /사업부 변경/ })
    );
    await userEventInstance.click(
      screen.getByRole('button', { name: /로그아웃/ })
    );

    expect(screen.queryByText('리빙솔루션사업부')).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /로그아웃/ })
    ).toBeInTheDocument();
  });

  it('서브메뉴에서 옵션을 클릭하면 서브메뉴가 닫히고 MyProfilePopoverMain 자신은 언마운트되지 않는다', async () => {
    const userEventInstance = userEvent.setup();
    render(<MyProfilePopoverMain user={user} />);

    await userEventInstance.click(
      screen.getByRole('button', { name: /사업부 변경/ })
    );
    await userEventInstance.click(screen.getByText('리빙솔루션사업부'));

    expect(screen.queryByText('리빙솔루션사업부')).not.toBeInTheDocument();
    expect(screen.getByText(user.name)).toBeInTheDocument();
  });

  it('서브메뉴에서 옵션을 클릭하면 onDepartmentSelect가 해당 사업부 코드(id)와 함께 정확히 1번 호출된다', async () => {
    const userEventInstance = userEvent.setup();
    const handleDepartmentSelect = vi.fn();
    render(
      <MyProfilePopoverMain
        user={user}
        onDepartmentSelect={handleDepartmentSelect}
      />
    );

    await userEventInstance.click(
      screen.getByRole('button', { name: /사업부 변경/ })
    );
    await userEventInstance.click(screen.getByText('리빙솔루션사업부'));

    expect(handleDepartmentSelect).toHaveBeenCalledTimes(1);
    expect(handleDepartmentSelect).toHaveBeenCalledWith('LIVING_SOLUTION');
  });

  it('user.department와 일치하는 사업부 옵션만 선택된 상태(aria-pressed)로 표시된다', async () => {
    const userEventInstance = userEvent.setup();
    render(
      <MyProfilePopoverMain
        user={{ name: '김상호', department: '리빙솔루션사업부' }}
      />
    );

    await userEventInstance.click(
      screen.getByRole('button', { name: /사업부 변경/ })
    );

    expect(
      screen.getByRole('button', { name: '리빙솔루션사업부' })
    ).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('button', { name: '키친솔루션사업부' })
    ).toHaveAttribute('aria-pressed', 'false');
  });
});
