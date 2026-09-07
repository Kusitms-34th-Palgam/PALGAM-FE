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
});
