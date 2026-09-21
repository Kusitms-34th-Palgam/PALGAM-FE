import { render, screen } from '@testing-library/react';
import { AxisEvaluationSection } from '@/widgets/seed-pool/AxisEvaluationSection';

const axes = [
  {
    label: '문제 경험',
    score: 58.33,
    reason: '건조 · 냄새 불편이 반복됐어요.',
  },
  {
    label: '제품 등장',
    score: 50,
    reason: '유사 기능 제품 4개를 확인했습니다.',
  },
  {
    label: '구매 · 사용 행동',
    score: 33.33,
    reason: '독립 거래 검증은 없습니다.',
  },
];

describe('AxisEvaluationSection', () => {
  it('항목별 라벨·점수(소수 2자리, 정수는 "50점")·사유를 표시한다', () => {
    render(<AxisEvaluationSection axes={axes} />);

    expect(screen.getByText('항목별 평가 근거')).toBeInTheDocument();
    expect(screen.getByText('문제 경험').nextElementSibling).toHaveTextContent(
      '58.33점'
    );
    expect(screen.getByText('제품 등장').nextElementSibling).toHaveTextContent(
      '50점'
    );
    expect(
      screen.getByText('건조 · 냄새 불편이 반복됐어요.')
    ).toBeInTheDocument();
  });

  it('0점이면 "미확인" 뱃지를 표시하고, 0이 아니면(33.33점 포함) 어떤 뱃지도 표시하지 않는다', () => {
    const { rerender } = render(<AxisEvaluationSection axes={axes} />);
    expect(screen.queryByText('미확인')).not.toBeInTheDocument();
    expect(screen.queryByText('부분 확인')).not.toBeInTheDocument();

    rerender(
      <AxisEvaluationSection
        axes={[
          { label: '관심 신호', score: 0, reason: '시계열이 부족합니다.' },
        ]}
      />
    );
    expect(screen.getByText('관심 신호').nextElementSibling).toHaveTextContent(
      '0점'
    );
    expect(screen.getByText('미확인')).toBeInTheDocument();
  });

  it('점수가 null이면 "-"를 표시하고 뱃지는 붙이지 않는다', () => {
    render(
      <AxisEvaluationSection
        axes={[{ label: '관심 신호', score: null, reason: null }]}
      />
    );

    expect(screen.getByText('관심 신호').nextElementSibling).toHaveTextContent(
      '-'
    );
    expect(screen.queryByText('미확인')).not.toBeInTheDocument();
  });

  it('reason이 null이면 사유 줄을 렌더하지 않는다', () => {
    render(
      <AxisEvaluationSection
        axes={[{ label: '문제 경험', score: 58.33, reason: null }]}
      />
    );

    expect(screen.getByRole('listitem').querySelector('p + p')).toBeNull();
  });
});
