import { render, screen } from '@testing-library/react';
import { BusinessFrame } from '@/widgets/seed-pool/BusinessFrame';

describe('BusinessFrame', () => {
  it('사업부 라벨과 개수를 칩에 표시한다', () => {
    render(
      <BusinessFrame
        label="키친솔루션사업부"
        products={[]}
        count={15}
        width={400}
        height={300}
      />
    );

    expect(screen.getByText('키친솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('15개')).toBeInTheDocument();
  });

  it('선택된 품목이 있으면 · 로 이어 함께 표시한다', () => {
    render(
      <BusinessFrame
        label="키친솔루션사업부"
        products={['냉장고', '정수기']}
        count={15}
        width={400}
        height={300}
      />
    );

    expect(screen.getByText('냉장고 · 정수기')).toBeInTheDocument();
  });
});
