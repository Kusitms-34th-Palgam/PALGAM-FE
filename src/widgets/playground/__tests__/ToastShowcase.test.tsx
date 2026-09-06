import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { ToastShowcase } from '@/widgets/playground/ToastShowcase';

describe('ToastShowcase', () => {
  it('초기 렌더링 시 기본 상태 텍스트가 보이고 Toast에 링크와 아이콘이 모두 렌더된다', () => {
    const { container } = render(<ToastShowcase />);

    expect(
      screen.getByText('hasButton=true / showLeftIcon=true')
    ).toBeInTheDocument();
    expect(screen.getByRole('link')).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('"버튼 토글" 클릭 시 상태 텍스트가 hasButton=false로 바뀌고 Toast의 링크가 사라진다', async () => {
    const user = userEvent.setup();
    render(<ToastShowcase />);

    await user.click(screen.getByRole('button', { name: '버튼 토글' }));

    expect(
      screen.getByText('hasButton=false / showLeftIcon=true')
    ).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('"아이콘 토글" 클릭 시 상태 텍스트가 showLeftIcon=false로 바뀌고 Toast의 아이콘이 사라진다', async () => {
    const user = userEvent.setup();
    const { container } = render(<ToastShowcase />);

    await user.click(screen.getByRole('button', { name: '아이콘 토글' }));

    expect(
      screen.getByText('hasButton=true / showLeftIcon=false')
    ).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('"버튼 토글"을 두 번 클릭하면 다시 hasButton=true로 돌아오고 링크가 다시 렌더된다', async () => {
    const user = userEvent.setup();
    render(<ToastShowcase />);
    const toggleButton = screen.getByRole('button', { name: '버튼 토글' });

    await user.click(toggleButton);
    await user.click(toggleButton);

    expect(
      screen.getByText('hasButton=true / showLeftIcon=true')
    ).toBeInTheDocument();
    expect(screen.getByRole('link')).toBeInTheDocument();
  });

  it('버튼 토글과 아이콘 토글을 모두 클릭하면 링크·아이콘이 사라지지만 메시지 텍스트는 유지된다', async () => {
    const user = userEvent.setup();
    const { container } = render(<ToastShowcase />);

    await user.click(screen.getByRole('button', { name: '버튼 토글' }));
    await user.click(screen.getByRole('button', { name: '아이콘 토글' }));

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeInTheDocument();
    expect(
      screen.getByText('인사이트 맵에 "1인 가구 니즈"가 생성되었습니다')
    ).toBeInTheDocument();
  });
});
