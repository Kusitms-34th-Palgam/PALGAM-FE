import { render, screen } from '@testing-library/react';
import { BulletList } from '@/components/BulletList';

describe('BulletList', () => {
  it('items 배열을 전달하면 각 항목이 리스트 아이템으로 개수·순서·텍스트 그대로 렌더된다', () => {
    render(<BulletList items={['첫번째', '두번째', '세번째']} />);

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(3);
    expect(items.map((item) => item.textContent)).toEqual([
      '첫번째',
      '두번째',
      '세번째',
    ]);
  });

  it('items가 빈 배열이면 리스트 아이템 없이 렌더된다', () => {
    render(<BulletList items={[]} />);

    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('className prop을 전달하면 기본 클래스와 함께 병합된다', () => {
    render(<BulletList items={['항목']} className="custom-class" />);

    const list = screen.getByRole('list');
    expect(list).toHaveClass('custom-class');
    expect(list).toHaveClass('list-disc');
  });

  it('배열에 동일한 문자열이 중복으로 있어도 에러 없이 모든 항목이 렌더된다', () => {
    render(<BulletList items={['중복', '중복', '다른항목']} />);

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(3);
    expect(items.map((item) => item.textContent)).toEqual([
      '중복',
      '중복',
      '다른항목',
    ]);
  });
});
