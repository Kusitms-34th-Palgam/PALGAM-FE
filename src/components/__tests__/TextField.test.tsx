import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { TextField } from '@/components/TextField';

describe('TextField', () => {
  it('props 생략(기본값)으로 렌더하면 placeholder 텍스트가 화면에 표시된다', () => {
    render(<TextField placeholder="검색어를 입력하세요" />);

    expect(
      screen.getByPlaceholderText('검색어를 입력하세요')
    ).toBeInTheDocument();
  });

  it('icon 생략(기본값 true) 시 검색 아이콘(svg)이 렌더된다', () => {
    const { container } = render(<TextField />);

    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('icon={false}이면 아이콘이 렌더되지 않는다', () => {
    const { container } = render(<TextField icon={false} />);

    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('size 생략(기본 M) 시 input에 text-body-2 클래스가 적용된다', () => {
    render(<TextField />);

    expect(screen.getByRole('textbox')).toHaveClass('text-body-2');
  });

  it('size="S"이면 input에 text-body-4 클래스가 적용된다', () => {
    render(<TextField size="S" />);

    expect(screen.getByRole('textbox')).toHaveClass('text-body-4');
  });

  it('사용자가 입력창에 타이핑하면 onChange가 호출된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<TextField value="" onChange={handleChange} />);

    await user.type(screen.getByRole('textbox'), 'a');

    expect(handleChange).toHaveBeenCalled();
  });

  it('value로 전달한 값이 입력창에 그대로 표시된다', () => {
    render(<TextField value="에어컨" onChange={() => {}} />);

    expect(screen.getByRole('textbox')).toHaveValue('에어컨');
  });

  it('disabled=true이면 input에 disabled 속성이 적용되고, 입력을 시도해도 값이 바뀌지 않는다', async () => {
    const user = userEvent.setup();
    render(<TextField disabled defaultValue="" />);
    const input = screen.getByRole('textbox');

    expect(input).toBeDisabled();
    await user.type(input, 'a');
    expect(input).toHaveValue('');
  });

  it('placeholder를 생략하면 placeholder 속성 없이 렌더된다', () => {
    render(<TextField />);

    expect(screen.getByRole('textbox')).not.toHaveAttribute('placeholder');
  });

  it('multiline={true}이면 input이 아닌 textarea가 렌더된다', () => {
    const { container } = render(<TextField multiline />);

    expect(container.querySelector('textarea')).toBeInTheDocument();
    expect(container.querySelector('input')).not.toBeInTheDocument();
  });

  it('multiline을 생략(기본값 false)하면 input이 렌더된다', () => {
    const { container } = render(<TextField />);

    expect(container.querySelector('input')).toBeInTheDocument();
    expect(container.querySelector('textarea')).not.toBeInTheDocument();
  });

  it('containerClassName을 전달하면 외곽 컨테이너에 해당 클래스가 적용된다', () => {
    const { container } = render(
      <TextField containerClassName="custom-container" />
    );

    expect(container.firstChild).toHaveClass('custom-container');
  });

  it('containerClassName을 생략하면 외곽 컨테이너에 기본 클래스(w-76)가 적용된다', () => {
    const { container } = render(<TextField />);

    expect(container.firstChild).toHaveClass('w-76');
  });

  it('multiline={true}에서도 placeholder/value/onChange 계약이 input과 동일하게 보장된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <TextField
        multiline
        placeholder="의견을 남겨주세요"
        value="에어컨"
        onChange={handleChange}
      />
    );
    const textarea = screen.getByPlaceholderText('의견을 남겨주세요');

    expect(textarea).toHaveValue('에어컨');
    await user.type(textarea, 'a');
    expect(handleChange).toHaveBeenCalled();
  });
});
