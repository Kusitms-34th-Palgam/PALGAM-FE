import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { CheckboxShowcase } from '@/widgets/playground/CheckboxShowcase';

describe('CheckboxShowcase', () => {
  it('"shape 전환" 버튼을 클릭하면 상태 텍스트가 shape=square에서 shape=circle로 바뀐다', async () => {
    const user = userEvent.setup();
    render(<CheckboxShowcase />);

    await user.click(screen.getByRole('button', { name: 'shape 전환' }));

    expect(screen.getByText(/shape=circle/)).toBeInTheDocument();
  });

  it('"size 전환" 버튼을 세 번 클릭하면 size가 M → S → XS → M 순서로 순환한다', async () => {
    const user = userEvent.setup();
    render(<CheckboxShowcase />);
    const sizeButton = screen.getByRole('button', { name: 'size 전환' });

    await user.click(sizeButton);
    expect(screen.getByText(/size=S/)).toBeInTheDocument();

    await user.click(sizeButton);
    expect(screen.getByText(/size=XS/)).toBeInTheDocument();

    await user.click(sizeButton);
    expect(screen.getByText(/size=M/)).toBeInTheDocument();
  });

  it('"checked 토글" 버튼을 클릭하면 상태 텍스트와 체크박스의 실제 checked 상태가 함께 바뀐다', async () => {
    const user = userEvent.setup();
    render(<CheckboxShowcase />);

    await user.click(screen.getByRole('button', { name: 'checked 토글' }));

    expect(screen.getByText(/checked=true/)).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('"disabled 토글" 버튼을 클릭하면 상태 텍스트와 체크박스의 실제 disabled 속성이 함께 바뀐다', async () => {
    const user = userEvent.setup();
    render(<CheckboxShowcase />);

    await user.click(screen.getByRole('button', { name: 'disabled 토글' }));

    expect(screen.getByText(/disabled=true/)).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeDisabled();
  });
});
