import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import {
  CustomerOpportunityDetailPanel,
  type CustomerOpportunityDetail,
} from '@/widgets/seed-pool/CustomerOpportunityDetailPanel';

const detail: CustomerOpportunityDetail = {
  axes: [
    {
      label: '문제 경험',
      score: 58.33,
      reason: '건조 · 냄새 불편이 반복됐어요.',
    },
  ],
  evidence: [
    { text: '젖은 운동화 근거', date: '2026.09.19', url: null },
    { text: '흡착 스티머 근거', date: '2026.09.18', url: null },
  ],
  sourceCounts: {
    community: 8,
    review: 5,
    article: 1,
    technical: 2,
    market: 0,
  },
};

const defaultProps = {
  title: '흡착 고정식 의류 스티머',
  hashtags: ['흡착 스티머', '의류 관리'],
  score: 38.333,
  detail,
  onBack: vi.fn(),
};

describe('CustomerOpportunityDetailPanel', () => {
  it('우측에 "고객 기회 근거 점수" 라벨과 점수(소수 2자리)를 표시한다', () => {
    render(<CustomerOpportunityDetailPanel {...defaultProps} />);

    expect(
      screen.getByText('고객 기회 근거 점수').nextElementSibling
    ).toHaveTextContent('38.33점');
  });

  it('점수가 null이면 "-"를 표시한다', () => {
    render(<CustomerOpportunityDetailPanel {...defaultProps} score={null} />);

    expect(
      screen.getByText('고객 기회 근거 점수').nextElementSibling
    ).toHaveTextContent('-');
  });

  it('제목과 해시태그를 표시하고, 해시태그가 비면 "#"을 렌더하지 않는다', () => {
    const { rerender } = render(
      <CustomerOpportunityDetailPanel {...defaultProps} />
    );
    expect(screen.getByText(defaultProps.title)).toBeInTheDocument();
    expect(screen.getByText('흡착 스티머')).toBeInTheDocument();
    expect(screen.getAllByText('#')).toHaveLength(2);

    rerender(
      <CustomerOpportunityDetailPanel {...defaultProps} hashtags={[]} />
    );
    expect(screen.queryByText('#')).not.toBeInTheDocument();
  });

  it('뒤로 버튼은 onBack, 닫기 버튼은 onClose를 각각 1회 호출한다', async () => {
    const user = userEvent.setup();
    const handleBack = vi.fn();
    const handleClose = vi.fn();
    render(
      <CustomerOpportunityDetailPanel
        {...defaultProps}
        onBack={handleBack}
        onClose={handleClose}
      />
    );

    await user.click(screen.getByRole('button', { name: '고객 기회 근거' }));
    await user.click(screen.getByRole('button', { name: '닫기' }));

    expect(handleBack).toHaveBeenCalledTimes(1);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('sourceCounts가 있으면 출처 종류별 칩(건수)과 재게시물 안내 문구를 표시한다', () => {
    render(<CustomerOpportunityDetailPanel {...defaultProps} />);

    expect(screen.getByText('커뮤니티').parentElement).toHaveTextContent(
      '커뮤니티'
    );
    expect(screen.getByText('8건')).toBeInTheDocument();
    expect(screen.getByText('사용 후기')).toBeInTheDocument();
    expect(screen.getByText('5건')).toBeInTheDocument();
    expect(screen.getByText('제품 기사')).toBeInTheDocument();
    expect(screen.getByText('1건')).toBeInTheDocument();
    expect(screen.getByText('기술 근거')).toBeInTheDocument();
    expect(screen.getByText('2건')).toBeInTheDocument();
    expect(screen.getByText('시장 자료')).toBeInTheDocument();
    expect(screen.getByText('0건')).toBeInTheDocument();
    expect(
      screen.getByText('같은 출처의 재게시물은 한 건으로 계산')
    ).toBeInTheDocument();
  });

  it('칩은 한 줄 가로 스크롤·snap 컨테이너이고 칩은 줄어들지 않는 고정 폭이다', () => {
    render(<CustomerOpportunityDetailPanel {...defaultProps} />);

    const chip = screen.getByText('커뮤니티').parentElement as HTMLElement;
    expect(chip.parentElement).toHaveClass(
      'overflow-x-auto',
      'snap-x',
      'snap-mandatory'
    );
    expect(chip).toHaveClass('w-36', 'shrink-0', 'snap-start');
  });

  it('sourceCounts가 없으면 칩과 안내 문구를 숨긴다', () => {
    render(
      <CustomerOpportunityDetailPanel
        {...defaultProps}
        detail={{ ...detail, sourceCounts: undefined }}
      />
    );

    expect(screen.queryByText('커뮤니티')).not.toBeInTheDocument();
    expect(screen.queryByText(/건$/)).not.toBeInTheDocument();
    expect(screen.queryByText(/재게시물/)).not.toBeInTheDocument();
  });

  it('evidence가 비면 "대표 근거" 섹션을 숨기고, 있으면 표시한다', () => {
    const { rerender } = render(
      <CustomerOpportunityDetailPanel {...defaultProps} />
    );
    expect(screen.getByText('대표 근거')).toBeInTheDocument();
    expect(screen.getByText('총 2개')).toBeInTheDocument();
    expect(screen.getByText('항목별 평가 근거')).toBeInTheDocument();

    rerender(
      <CustomerOpportunityDetailPanel
        {...defaultProps}
        detail={{ ...detail, evidence: [] }}
      />
    );
    expect(screen.queryByText('대표 근거')).not.toBeInTheDocument();
    expect(screen.getByText('항목별 평가 근거')).toBeInTheDocument();
  });
});
