import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { Textarea } from '@/components/Textarea';

describe('Textarea', () => {
  it('label을 생략하면 label 요소가 렌더되지 않는다', () => {
    render(<Textarea value="" onChange={() => {}} />);

    expect(
      screen.queryByText(/./, { selector: 'label' })
    ).not.toBeInTheDocument();
  });

  it('label을 전달하면 텍스트가 표시되고 textarea와 접근성으로 연결된다', () => {
    render(<Textarea label="내용" value="" onChange={() => {}} />);

    expect(screen.getByRole('textbox', { name: '내용' })).toBeInTheDocument();
  });

  it('maxLength를 생략하면 글자수 카운터가 렌더되지 않는다', () => {
    render(<Textarea value="안녕" onChange={() => {}} />);

    expect(screen.queryByText(/\/\d/)).not.toBeInTheDocument();
  });

  it('maxLength와 value를 전달하면 "값 길이/제한" 형태로 카운터가 표시된다', () => {
    render(<Textarea value="안녕" maxLength={100} onChange={() => {}} />);

    expect(screen.getByText('2/100')).toBeInTheDocument();
  });

  it('value가 빈 문자열이면 카운터가 0부터 표시된다', () => {
    render(<Textarea value="" maxLength={100} onChange={() => {}} />);

    expect(screen.getByText('0/100')).toBeInTheDocument();
  });

  it('사용자가 입력창에 타이핑하면 onChange가 호출된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Textarea value="" onChange={handleChange} />);

    await user.type(screen.getByRole('textbox'), 'a');

    expect(handleChange).toHaveBeenCalled();
  });

  it('value로 전달한 값이 textarea에 그대로 표시된다', () => {
    render(<Textarea value="테스트 내용" onChange={() => {}} />);

    expect(screen.getByRole('textbox')).toHaveValue('테스트 내용');
  });

  it('containerClassName을 전달하면 최상위 컨테이너에 클래스가 적용된다', () => {
    const { container } = render(
      <Textarea
        value=""
        onChange={() => {}}
        containerClassName="custom-class"
      />
    );

    expect(container.firstChild).toHaveClass('custom-class');
  });
});
