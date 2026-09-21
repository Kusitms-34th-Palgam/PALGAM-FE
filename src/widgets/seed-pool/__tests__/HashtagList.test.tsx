import { render, screen } from '@testing-library/react';
import { HashtagList } from '@/widgets/seed-pool/HashtagList';

describe('HashtagList', () => {
  it('각 해시태그가 "#" 접두사와 함께 렌더된다', () => {
    render(<HashtagList hashtags={['흡착 스티머', '의류 관리']} />);

    expect(
      screen.getByText('흡착 스티머').previousElementSibling
    ).toHaveTextContent('#');
    expect(
      screen.getByText('의류 관리').previousElementSibling
    ).toHaveTextContent('#');
    expect(screen.getAllByText('#')).toHaveLength(2);
  });

  it('빈 배열이면 "#"을 렌더하지 않는다', () => {
    render(<HashtagList hashtags={[]} />);

    expect(screen.queryByText('#')).not.toBeInTheDocument();
  });

  it('같은 해시태그가 중복돼도 모두 렌더된다', () => {
    render(<HashtagList hashtags={['가전', '가전']} />);

    expect(screen.getAllByText('가전')).toHaveLength(2);
  });
});
