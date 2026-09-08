import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { Dialog } from '@/components/Dialog';

describe('Dialog', () => {
  it('SolidButton 타입으로 렌더하면 role="dialog"와 aria-modal="true"가 적용된다', () => {
    render(
      <Dialog
        type="SolidButton"
        title="제목"
        description="설명"
        onClose={vi.fn()}
        confirmText="확인"
        onConfirm={vi.fn()}
      />
    );

    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
  });

  it('title과 description 텍스트가 화면에 표시된다', () => {
    render(
      <Dialog
        type="SolidButton"
        title="제목입니다"
        description="설명입니다"
        onClose={vi.fn()}
        confirmText="확인"
        onConfirm={vi.fn()}
      />
    );

    expect(screen.getByText('제목입니다')).toBeInTheDocument();
    expect(screen.getByText('설명입니다')).toBeInTheDocument();
  });

  it('dialog가 title 텍스트를 접근 가능한 이름으로 갖는다', () => {
    render(
      <Dialog
        type="SolidButton"
        title="제목"
        description="설명"
        onClose={vi.fn()}
        confirmText="확인"
        onConfirm={vi.fn()}
      />
    );

    expect(screen.getByRole('dialog', { name: '제목' })).toBeInTheDocument();
  });

  it('type="SolidButton"이면 취소 버튼과 confirmText 버튼이 모두 렌더된다', () => {
    render(
      <Dialog
        type="SolidButton"
        title="제목"
        description="설명"
        onClose={vi.fn()}
        confirmText="삭제"
        onConfirm={vi.fn()}
      />
    );

    expect(screen.getByRole('button', { name: '취소' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '삭제' })).toBeInTheDocument();
  });

  it('type="SolidButton"에서 취소 버튼을 클릭하면 onClose만 호출된다', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();
    const handleConfirm = vi.fn();
    render(
      <Dialog
        type="SolidButton"
        title="제목"
        description="설명"
        onClose={handleClose}
        confirmText="확인"
        onConfirm={handleConfirm}
      />
    );

    await user.click(screen.getByRole('button', { name: '취소' }));

    expect(handleClose).toHaveBeenCalledTimes(1);
    expect(handleConfirm).not.toHaveBeenCalled();
  });

  it('type="SolidButton"에서 confirmText 버튼을 클릭하면 onConfirm만 호출된다', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();
    const handleConfirm = vi.fn();
    render(
      <Dialog
        type="SolidButton"
        title="제목"
        description="설명"
        onClose={handleClose}
        confirmText="확인"
        onConfirm={handleConfirm}
      />
    );

    await user.click(screen.getByRole('button', { name: '확인' }));

    expect(handleConfirm).toHaveBeenCalledTimes(1);
    expect(handleClose).not.toHaveBeenCalled();
  });

  it('type="TextButton"이면 confirmText 버튼만 렌더되고 취소 버튼은 없다', () => {
    render(
      <Dialog
        type="TextButton"
        title="제목"
        description="설명"
        confirmText="닫기"
        onConfirm={vi.fn()}
      />
    );

    expect(screen.getByRole('button', { name: '닫기' })).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: '취소' })
    ).not.toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(1);
  });

  it('type="TextButton"에서 confirmText 버튼을 클릭하면 onConfirm이 호출된다', async () => {
    const user = userEvent.setup();
    const handleConfirm = vi.fn();
    render(
      <Dialog
        type="TextButton"
        title="제목"
        description="설명"
        confirmText="닫기"
        onConfirm={handleConfirm}
      />
    );

    await user.click(screen.getByRole('button', { name: '닫기' }));

    expect(handleConfirm).toHaveBeenCalledTimes(1);
  });

  it('description이 빈 문자열이어도 dialog는 정상 렌더된다', () => {
    render(
      <Dialog
        type="TextButton"
        title="제목"
        description=""
        confirmText="확인"
        onConfirm={vi.fn()}
      />
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('제목')).toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 기존 클래스와 병합된다', () => {
    render(
      <Dialog
        type="TextButton"
        title="제목"
        description="설명"
        confirmText="확인"
        onConfirm={vi.fn()}
        className="custom-class"
      />
    );
    const dialog = screen.getByRole('dialog');

    expect(dialog).toHaveClass('custom-class');
    expect(dialog).toHaveClass('bg-background-normal');
  });
});
