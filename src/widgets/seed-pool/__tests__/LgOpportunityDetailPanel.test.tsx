import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import {
  LgOpportunityDetailPanel,
  type LgOpportunityDetail,
} from '@/widgets/seed-pool/LgOpportunityDetailPanel';

const lgOpportunity = {
  score: 58.333,
  technologyFit: 50,
  customerChannelFit: null,
  portfolioFit: 75,
};

const detail: LgOpportunityDetail = {
  customerTask: '스팀을 통한 의류관리와 주름 완화',
  business: 'LG Home Appliance 의류관리',
  relatedProducts: [
    { name: 'LG Styler', status: 'CONFIRMED', url: null },
    { name: 'LG Styler Pro', status: 'CONFIRMED', url: null },
  ],
  relatedTechnologies: [
    { name: '고압 핸디 스팀', status: 'CONFIRMED', url: null },
    { name: '흡착 고정', status: 'CONFIRMED', url: null },
  ],
  internalChecks: [
    { type: 'TARGET_CUSTOMER', status: 'HOLD', note: null },
    { type: 'SALES_CHANNEL', status: 'HOLD', note: null },
    { type: 'COST_STRUCTURE', status: 'HOLD', note: null },
    { type: 'DEVELOPMENT_EFFORT', status: 'HOLD', note: null },
    { type: 'STRATEGIC_PRIORITY', status: 'HOLD', note: null },
  ],
};

const defaultProps = {
  title: '흡착 고정식 의류 스티머',
  hashtags: ['흡착 스티머', '의류 관리'],
  lgOpportunity,
  detail,
  onBack: vi.fn(),
};

const getValue = (label: string) =>
  screen.getByText(label).nextElementSibling as HTMLElement;

describe('LgOpportunityDetailPanel', () => {
  it('뒤로 버튼 라벨 "LG 기회도"와 우측 "LG 기회도 점수"를 소수 2자리로 표시한다', () => {
    render(<LgOpportunityDetailPanel {...defaultProps} />);

    expect(
      screen.getByRole('button', { name: 'LG 기회도' })
    ).toBeInTheDocument();
    expect(getValue('LG 기회도 점수')).toHaveTextContent('58.33점');
  });

  it('점수가 null이면 점수 자리에 "-"를 표시한다', () => {
    render(
      <LgOpportunityDetailPanel
        {...defaultProps}
        lgOpportunity={{ ...lgOpportunity, score: null }}
      />
    );

    expect(getValue('LG 기회도 점수')).toHaveTextContent('-');
  });

  it('접점 3칸의 점수를 표시하고 null인 칸만 "-"로 표시한다', () => {
    render(<LgOpportunityDetailPanel {...defaultProps} />);

    expect(getValue('기술 접점')).toHaveTextContent('50점');
    expect(getValue('고객 · 채널 접점')).toHaveTextContent('-');
    expect(getValue('포트폴리오 접점')).toHaveTextContent('75점');
  });

  it('customerTask가 있으면 "기회 배경 및 시장 진단" 아래 부제로 표시하고, null이면 부제 없이 제목만 남는다', () => {
    const { rerender } = render(<LgOpportunityDetailPanel {...defaultProps} />);

    expect(getValue('기회 배경 및 시장 진단')).toHaveTextContent(
      '스팀을 통한 의류관리와 주름 완화'
    );

    rerender(
      <LgOpportunityDetailPanel
        {...defaultProps}
        detail={{ ...detail, customerTask: null }}
      />
    );

    expect(screen.getByText('기회 배경 및 시장 진단')).toBeInTheDocument();
    expect(
      screen.queryByText('스팀을 통한 의류관리와 주름 완화')
    ).not.toBeInTheDocument();
  });

  it('관련 사업·제품·기술을 표시하고 제품·기술은 쉼표로 이어 붙인다', () => {
    render(<LgOpportunityDetailPanel {...defaultProps} />);

    expect(getValue('관련 사업')).toHaveTextContent(
      'LG Home Appliance 의류관리'
    );
    expect(getValue('관련 LG 제품')).toHaveTextContent(
      'LG Styler, LG Styler Pro'
    );
    expect(getValue('관련 기술')).toHaveTextContent(
      '고압 핸디 스팀, 흡착 고정'
    );
  });

  it('사업이 null이거나 제품·기술이 빈 배열이면 해당 칸에 "-"를 표시한다', () => {
    render(
      <LgOpportunityDetailPanel
        {...defaultProps}
        detail={{
          ...detail,
          business: null,
          relatedProducts: [],
          relatedTechnologies: [],
        }}
      />
    );

    expect(getValue('관련 사업')).toHaveTextContent('-');
    expect(getValue('관련 LG 제품')).toHaveTextContent('-');
    expect(getValue('관련 기술')).toHaveTextContent('-');
  });

  it('"유사 기능 제품 N개 확인"의 N은 관련 제품 수와 같고 0개도 표시한다', () => {
    const { rerender } = render(<LgOpportunityDetailPanel {...defaultProps} />);

    expect(screen.getByText('유사 기능 제품 2개 확인')).toBeInTheDocument();

    rerender(
      <LgOpportunityDetailPanel
        {...defaultProps}
        detail={{ ...detail, relatedProducts: [] }}
      />
    );

    expect(screen.getByText('유사 기능 제품 0개 확인')).toBeInTheDocument();
  });

  it('"내부 확인 항목" 5개가 아이콘과 함께 프론트 라벨로 표시된다 (백엔드는 type 코드만 준다)', () => {
    render(<LgOpportunityDetailPanel {...defaultProps} />);

    expect(screen.getByText('내부 확인 항목')).toBeInTheDocument();
    [
      '목표 고객',
      '판매 채널',
      '예상 원가',
      '개발 기간',
      '전략 우선순위',
    ].forEach((label) => {
      expect(
        screen.getByText(label).parentElement?.querySelector('svg')
      ).toBeInTheDocument();
    });
  });

  it('internalChecks가 null이면 "내부 확인 항목" 섹션을 그리지 않는다', () => {
    render(
      <LgOpportunityDetailPanel
        {...defaultProps}
        detail={{ ...detail, internalChecks: null }}
      />
    );

    expect(screen.queryByText('내부 확인 항목')).not.toBeInTheDocument();
  });

  it('모르는 type 코드는 아이콘 없이 코드 문자열 그대로 표시한다', () => {
    render(
      <LgOpportunityDetailPanel
        {...defaultProps}
        detail={{
          ...detail,
          internalChecks: [{ type: 'NEW_CHECK', status: 'HOLD', note: null }],
        }}
      />
    );

    expect(screen.getByText('NEW_CHECK')).toBeInTheDocument();
    expect(
      screen.getByText('NEW_CHECK').parentElement?.querySelector('svg')
    ).not.toBeInTheDocument();
  });

  it('뒤로 버튼은 onBack을, 닫기 버튼은 onClose를 1회씩 호출한다', async () => {
    const user = userEvent.setup();
    const handleBack = vi.fn();
    const handleClose = vi.fn();
    render(
      <LgOpportunityDetailPanel
        {...defaultProps}
        onBack={handleBack}
        onClose={handleClose}
      />
    );

    await user.click(screen.getByRole('button', { name: 'LG 기회도' }));
    expect(handleBack).toHaveBeenCalledTimes(1);
    expect(handleClose).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: '닫기' }));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
