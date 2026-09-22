import { fireEvent, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { CommentField } from '@/widgets/seed-pool/CommentField';

describe('CommentField', () => {
  it('placeholder prop이 textarea의 placeholder로 표시된다', () => {
    render(<CommentField placeholder="댓글을 입력하세요" />);

    expect(
      screen.getByPlaceholderText('댓글을 입력하세요')
    ).toBeInTheDocument();
  });

  it('value prop이 textarea 값으로 표시된다', () => {
    render(<CommentField value="좋은 아이디어네요" onChange={() => {}} />);

    expect(screen.getByRole('textbox')).toHaveValue('좋은 아이디어네요');
  });

  it('사용자가 입력하면 onChange가 이벤트 객체가 아닌 문자열 값으로 호출된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<CommentField value="" onChange={handleChange} />);

    await user.type(screen.getByRole('textbox'), 'a');

    expect(handleChange).toHaveBeenCalledWith('a');
  });

  it('전송 버튼(aria-label="댓글 전송")을 클릭하면 onClick이 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<CommentField onClick={handleClick} />);

    await user.click(screen.getByRole('button', { name: '댓글 전송' }));

    expect(handleClick).toHaveBeenCalled();
  });

  it('입력창에서 Enter를 누르면 줄바꿈 없이 onClick이 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<CommentField value="" onChange={() => {}} onClick={handleClick} />);

    await user.type(screen.getByRole('textbox'), '{Enter}');

    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('textbox')).toHaveValue('');
  });

  it('Shift+Enter는 전송하지 않고 줄바꿈으로 남긴다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<CommentField onClick={handleClick} />);

    await user.type(screen.getByRole('textbox'), '{Shift>}{Enter}{/Shift}');

    expect(handleClick).not.toHaveBeenCalled();
    expect(screen.getByRole('textbox')).toHaveValue('\n');
  });

  it('글자 조합 중(isComposing)의 Enter는 전송하지 않는다', () => {
    const handleClick = vi.fn();
    render(<CommentField onClick={handleClick} />);

    fireEvent.keyDown(screen.getByRole('textbox'), {
      key: 'Enter',
      isComposing: true,
    });

    expect(handleClick).not.toHaveBeenCalled();
  });

  it('className을 전달하면 최상위 컨테이너에 반영된다', () => {
    const { container } = render(<CommentField className="w-76" />);

    expect(container.firstChild).toHaveClass('w-76');
  });

  it('value가 비어있으면 전송 버튼이 기본 배경색이고 hover 시 cursor-pointer가 아니다', () => {
    render(<CommentField value="" onChange={() => {}} />);

    const button = screen.getByRole('button', { name: '댓글 전송' });
    expect(button).toHaveClass('bg-background-tetiary-darker');
    expect(button).not.toHaveClass('cursor-pointer');
    expect(button).not.toHaveClass('bg-background-primary');
  });

  it('value가 한 글자라도 있으면 전송 버튼이 primary 배경색과 cursor-pointer를 갖는다', () => {
    render(<CommentField value="a" onChange={() => {}} />);

    const button = screen.getByRole('button', { name: '댓글 전송' });
    expect(button).toHaveClass('bg-background-primary');
    expect(button).toHaveClass('cursor-pointer');
    expect(button).not.toHaveClass('bg-background-tetiary-darker');
  });
});
