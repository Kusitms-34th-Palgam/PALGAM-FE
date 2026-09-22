import { act, fireEvent, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { InformationRightSidebar } from '@/widgets/seed-pool/InformationRightSidebar';
import type { BusinessDivision } from '@/types/businessDivision';

const defaultProperty: BusinessDivision = 'KITCHEN_SOLUTION';

const defaultProps = {
  businessDivision: defaultProperty,
  title: '스마트 냉장고 트렌드',
  priorityScore: 48.29,
  provisionalSummary: '구매 행동은 추가 검증이 필요합니다.',
  hashtags: ['가전', 'AI'],
  market: {
    currentSize: { year: 2025, value: 1500, unit: '억원' as const },
    recentGrowth: 35,
    forecastCagr: 4.8,
    historicalCagr: null,
  },
  customerOpportunity: {
    score: 38.88,
    problemExperience: 58.33,
    solvability: 50,
    purchaseBehavior: 33.33,
    interestSignal: null,
  },
  lgOpportunity: {
    score: 58.88,
    technologyFit: 50,
    customerChannelFit: 50,
    portfolioFit: 75,
  },
  commentCount: 3,
  comments: [],
};

const marketDetail = {
  score: 77.5,
  growthTrendLabel: '급가속',
  growthRateChangePp: 5.7,
  series: [
    { year: 2024, value: 1330, unit: '억원' as const },
    { year: 2025, value: 1500, unit: '억원' as const },
  ],
  scopeType: 'adjacent' as const,
  scopeLabel: '인접 시장 참고',
  geography: '글로벌',
  currency: 'USD',
  baseYear: 2025,
};

const customerOpportunityDetail = {
  axes: [{ label: '문제 경험', score: 58.33, reason: '불편이 반복됐어요.' }],
  evidence: [{ text: '근거 본문', date: '2026.09.19', url: null }],
};

const lgOpportunityDetail = {
  customerTask: '스팀을 통한 의류관리와 주름 완화',
  business: 'LG Home Appliance 의류관리',
  relatedProducts: [{ name: 'LG Styler', status: 'CONFIRMED', url: null }],
  relatedTechnologies: [
    { name: '고압 핸디 스팀', status: 'CONFIRMED', url: null },
  ],
  internalChecks: [{ type: 'TARGET_CUSTOMER', status: 'HOLD', note: null }],
};

describe('InformationRightSidebar', () => {
  it('기본 props로 렌더 시 title, 고정 카드 제목, 조사 우선 순위가 화면에 표시된다', () => {
    render(<InformationRightSidebar {...defaultProps} />);

    expect(screen.getByText(defaultProps.title)).toBeInTheDocument();
    expect(screen.getByText('조사 우선 순위')).toBeInTheDocument();
    expect(screen.getByText('시장성')).toBeInTheDocument();
    expect(screen.getByText('고객 기회')).toBeInTheDocument();
    expect(screen.getByText('LG 기회도')).toBeInTheDocument();
  });
  it('조사 우선 순위 점수는 소수로 오면 소수 그대로 표시하고, null이면 "-"를 표시한다', () => {
    const { rerender } = render(<InformationRightSidebar {...defaultProps} />);
    expect(screen.getByText('48.29점')).toBeInTheDocument();

    rerender(
      <InformationRightSidebar {...defaultProps} priorityScore={70.67} />
    );
    expect(screen.getByText('70.67점')).toBeInTheDocument();

    rerender(
      <InformationRightSidebar {...defaultProps} priorityScore={null} />
    );
    expect(screen.queryByText('70.67점')).not.toBeInTheDocument();
    expect(
      screen.getByText('조사 우선 순위').nextElementSibling
    ).toHaveTextContent('-');
  });
  it('provisionalSummary가 있으면 잠정평가 문구로 렌더되고, null이면 "-"를 표시한다', () => {
    const { rerender } = render(<InformationRightSidebar {...defaultProps} />);
    expect(screen.getByText('잠정평가')).toBeInTheDocument();
    expect(
      screen.getByText(defaultProps.provisionalSummary)
    ).toBeInTheDocument();

    rerender(
      <InformationRightSidebar {...defaultProps} provisionalSummary={null} />
    );
    expect(screen.getByText('잠정평가')).toBeInTheDocument();
    expect(
      screen.queryByText(defaultProps.provisionalSummary)
    ).not.toBeInTheDocument();
    expect(screen.getByText('잠정평가').nextElementSibling).toHaveTextContent(
      '-'
    );
  });
  it('고객 기회·LG 기회도 점수는 소수 2자리까지 표시하고 값이 없으면 "-"를 표시한다', () => {
    render(<InformationRightSidebar {...defaultProps} />);

    expect(screen.getByText('38.88점')).toBeInTheDocument();
    expect(screen.getByText('58.33점')).toBeInTheDocument();
    expect(screen.getAllByText('50점').length).toBeGreaterThan(0);
    expect(screen.getByText('75점')).toBeInTheDocument();
    expect(screen.getByText('관심 신호').nextElementSibling).toHaveTextContent(
      '-'
    );
  });
  it('시장성: 시장 규모·작년 대비·전망 CAGR을 표시하고 과거 CAGR이 null이면 "미확인" 뱃지를 표시한다', () => {
    render(<InformationRightSidebar {...defaultProps} />);

    expect(screen.getByText('1500')).toBeInTheDocument();
    expect(screen.getByText('억원')).toBeInTheDocument();
    expect(screen.getByText('35%')).toBeInTheDocument();
    expect(screen.getByText('+4.8%')).toBeInTheDocument();
    expect(screen.getByText('미확인')).toBeInTheDocument();
  });
  it('시장성: 단위가 billion이면 "$"와 "2.4B"로 나눠 표시한다', () => {
    render(
      <InformationRightSidebar
        {...defaultProps}
        market={{
          ...defaultProps.market,
          currentSize: { year: 2025, value: 2.4, unit: 'billion' },
        }}
      />
    );

    expect(screen.getByText('$')).toBeInTheDocument();
    expect(screen.getByText('2.4B')).toBeInTheDocument();
    expect(screen.queryByText('billion')).not.toBeInTheDocument();
  });

  it('시장성: 과거 CAGR 값이 있으면 뱃지 대신 부호 있는 %로, 작년 대비 성장률이 null이면 해당 줄을 숨긴다', () => {
    render(
      <InformationRightSidebar
        {...defaultProps}
        market={{
          ...defaultProps.market,
          historicalCagr: 3.2,
          recentGrowth: null,
        }}
      />
    );

    expect(screen.getByText('+3.2%')).toBeInTheDocument();
    expect(screen.queryByText('미확인')).not.toBeInTheDocument();
    expect(screen.queryByText(/작년 대비/)).not.toBeInTheDocument();
  });
  it('닫기 버튼 클릭 시 onClose가 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();
    render(<InformationRightSidebar {...defaultProps} onClose={handleClose} />);

    await user.click(screen.getByRole('button', { name: '닫기' }));

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('시장성 상세: marketDetail이 있으면 시장성 카드 헤더가 버튼이고, 없으면 버튼이 아니다', () => {
    const { rerender } = render(
      <InformationRightSidebar {...defaultProps} marketDetail={marketDetail} />
    );
    expect(screen.getByRole('button', { name: '시장성' })).toBeInTheDocument();

    rerender(<InformationRightSidebar {...defaultProps} />);
    expect(
      screen.queryByRole('button', { name: '시장성' })
    ).not.toBeInTheDocument();
  });

  it('시장성 상세: 시장성 카드를 누르면 상세 화면으로 바뀌고 기본 화면 요소는 사라진다', async () => {
    const user = userEvent.setup();
    render(
      <InformationRightSidebar {...defaultProps} marketDetail={marketDetail} />
    );

    await user.click(screen.getByRole('button', { name: '시장성' }));

    expect(
      screen.getByRole('button', { name: '시장성 상세' })
    ).toBeInTheDocument();
    expect(screen.getByText('부분 평가')).toBeInTheDocument();
    expect(screen.queryByText('조사 우선 순위')).not.toBeInTheDocument();
    expect(screen.queryByText('고객 기회')).not.toBeInTheDocument();
  });

  it('시장성 상세: 뒤로 버튼을 누르면 기본 화면으로 돌아온다', async () => {
    const user = userEvent.setup();
    render(
      <InformationRightSidebar {...defaultProps} marketDetail={marketDetail} />
    );

    await user.click(screen.getByRole('button', { name: '시장성' }));
    await user.click(screen.getByRole('button', { name: '시장성 상세' }));

    expect(screen.getByText('조사 우선 순위')).toBeInTheDocument();
    expect(screen.getByText('고객 기회')).toBeInTheDocument();
    expect(screen.queryByText('부분 평가')).not.toBeInTheDocument();
  });

  it('시장성 상세: 상세 화면의 닫기 버튼도 onClose를 1회 호출한다', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();
    render(
      <InformationRightSidebar
        {...defaultProps}
        marketDetail={marketDetail}
        onClose={handleClose}
      />
    );

    await user.click(screen.getByRole('button', { name: '시장성' }));
    await user.click(screen.getByRole('button', { name: '닫기' }));

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('고객 기회 상세: customerOpportunityDetail이 있으면 고객 기회 카드 헤더가 버튼이고, 없으면 버튼이 아니다', () => {
    const { rerender } = render(
      <InformationRightSidebar
        {...defaultProps}
        customerOpportunityDetail={customerOpportunityDetail}
      />
    );
    expect(
      screen.getByRole('button', { name: /고객 기회/ })
    ).toBeInTheDocument();

    rerender(<InformationRightSidebar {...defaultProps} />);
    expect(
      screen.queryByRole('button', { name: /고객 기회/ })
    ).not.toBeInTheDocument();
  });

  it('고객 기회 상세: 카드를 누르면 상세 화면으로 바뀌고 기본 화면 요소는 사라진다', async () => {
    const user = userEvent.setup();
    render(
      <InformationRightSidebar
        {...defaultProps}
        customerOpportunityDetail={customerOpportunityDetail}
      />
    );

    await user.click(screen.getByRole('button', { name: /고객 기회/ }));

    expect(
      screen.getByRole('button', { name: '고객 기회 근거' })
    ).toBeInTheDocument();
    expect(screen.getByText('고객 기회 근거 점수')).toBeInTheDocument();
    expect(screen.queryByText('조사 우선 순위')).not.toBeInTheDocument();
    expect(screen.queryByText('시장성')).not.toBeInTheDocument();
  });

  it('고객 기회 상세: 뒤로 버튼을 누르면 기본 화면으로 돌아온다', async () => {
    const user = userEvent.setup();
    render(
      <InformationRightSidebar
        {...defaultProps}
        customerOpportunityDetail={customerOpportunityDetail}
      />
    );

    await user.click(screen.getByRole('button', { name: /고객 기회/ }));
    await user.click(screen.getByRole('button', { name: '고객 기회 근거' }));

    expect(screen.getByText('조사 우선 순위')).toBeInTheDocument();
    expect(screen.queryByText('고객 기회 근거 점수')).not.toBeInTheDocument();
  });

  it('고객 기회 상세: 상세 화면의 닫기 버튼도 onClose를 1회 호출한다', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();
    render(
      <InformationRightSidebar
        {...defaultProps}
        customerOpportunityDetail={customerOpportunityDetail}
        onClose={handleClose}
      />
    );

    await user.click(screen.getByRole('button', { name: /고객 기회/ }));
    await user.click(screen.getByRole('button', { name: '닫기' }));

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('LG 기회도 상세: lgOpportunityDetail이 있으면 LG 기회도 카드 헤더가 버튼이고, 없으면 버튼이 아니다', () => {
    const { rerender } = render(
      <InformationRightSidebar
        {...defaultProps}
        lgOpportunityDetail={lgOpportunityDetail}
      />
    );
    expect(
      screen.getByRole('button', { name: /LG 기회도/ })
    ).toBeInTheDocument();

    rerender(<InformationRightSidebar {...defaultProps} />);
    expect(
      screen.queryByRole('button', { name: /LG 기회도/ })
    ).not.toBeInTheDocument();
  });

  it('LG 기회도 상세: 카드를 누르면 상세 화면으로 바뀌고 뒤로 버튼으로 기본 화면에 돌아온다', async () => {
    const user = userEvent.setup();
    render(
      <InformationRightSidebar
        {...defaultProps}
        lgOpportunityDetail={lgOpportunityDetail}
      />
    );

    await user.click(screen.getByRole('button', { name: /LG 기회도/ }));

    expect(screen.getByText('LG 기회도 점수')).toBeInTheDocument();
    expect(screen.queryByText('조사 우선 순위')).not.toBeInTheDocument();
    expect(screen.queryByText('시장성')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'LG 기회도' }));

    expect(screen.getByText('조사 우선 순위')).toBeInTheDocument();
    expect(screen.queryByText('LG 기회도 점수')).not.toBeInTheDocument();
  });

  it('LG 기회도 상세: 상세 화면의 닫기 버튼도 onClose를 1회 호출한다', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();
    render(
      <InformationRightSidebar
        {...defaultProps}
        lgOpportunityDetail={lgOpportunityDetail}
        onClose={handleClose}
      />
    );

    await user.click(screen.getByRole('button', { name: /LG 기회도/ }));
    await user.click(screen.getByRole('button', { name: '닫기' }));

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  describe('스크롤 영역과 코멘트 팝오버', () => {
    afterEach(() => vi.restoreAllMocks());

    const rect = (values: Partial<DOMRect>) =>
      ({
        top: 0,
        left: 0,
        width: 0,
        height: 0,
        right: 0,
        bottom: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
        ...values,
      }) as DOMRect;

    const getScrollArea = () =>
      screen.getByText('조사 우선 순위').closest('.overflow-y-auto');

    it('기본 화면: 코멘트 영역이 헤더·카드와 같은 스크롤 영역 안에 있다', () => {
      render(
        <InformationRightSidebar
          {...defaultProps}
          latestComment={{
            id: '1',
            nickname: '김철수',
            date: '2024.01.01',
            content: '좋은 정보네요',
          }}
        />
      );

      const scrollArea = getScrollArea();
      expect(scrollArea).not.toBeNull();
      expect(scrollArea).toContainElement(screen.getByText('시장성'));
      expect(scrollArea).toContainElement(screen.getByText('코멘트'));
      expect(scrollArea).toContainElement(screen.getByText('좋은 정보네요'));
    });

    it('상세 화면(시장성·고객 기회)도 스크롤 영역 안에 렌더된다', async () => {
      const user = userEvent.setup();
      render(
        <InformationRightSidebar
          {...defaultProps}
          marketDetail={marketDetail}
          customerOpportunityDetail={customerOpportunityDetail}
        />
      );

      await user.click(screen.getByRole('button', { name: '시장성' }));
      expect(
        screen.getByText('부분 평가').closest('.overflow-y-auto')
      ).not.toBeNull();

      await user.click(screen.getByRole('button', { name: '시장성 상세' }));
      await user.click(screen.getByRole('button', { name: /고객 기회/ }));
      expect(
        screen.getByText('고객 기회 근거 점수').closest('.overflow-y-auto')
      ).not.toBeNull();
    });

    it('"전체보기"를 누르면 코멘트 팝오버가 사이드바 밖(body)에 렌더되고, 다시 누르면 닫힌다', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <InformationRightSidebar {...defaultProps} />
      );

      await user.click(screen.getByRole('button', { name: '전체보기' }));

      const dialog = screen.getByRole('dialog', { name: '댓글' });
      expect(container).not.toContainElement(dialog);
      expect(document.body).toContainElement(dialog);

      await user.click(screen.getByRole('button', { name: '전체보기' }));
      expect(
        screen.queryByRole('dialog', { name: '댓글' })
      ).not.toBeInTheDocument();
    });

    it('팝오버 위치는 사이드바 위쪽 경계(top)와 왼쪽 경계 − 16px(left)로 계산되고, 스크롤·리사이즈 시 갱신된다', async () => {
      const user = userEvent.setup();
      render(<InformationRightSidebar {...defaultProps} />);
      const sidebar = getScrollArea()?.parentElement;
      let sidebarLeft = 700;
      let sidebarTop = 300;
      vi.spyOn(
        HTMLElement.prototype,
        'getBoundingClientRect'
      ).mockImplementation(function (this: HTMLElement) {
        if (this === sidebar)
          return rect({ top: sidebarTop, left: sidebarLeft });
        return rect({});
      });

      await user.click(screen.getByRole('button', { name: '전체보기' }));
      const popover = screen.getByRole('dialog', {
        name: '댓글',
      }).parentElement;
      expect(popover).toHaveStyle({ top: '300px', left: '684px' });

      sidebarTop = 100;
      fireEvent.scroll(window);
      expect(popover).toHaveStyle({ top: '100px', left: '684px' });

      sidebarLeft = 500;
      fireEvent(window, new Event('resize'));
      expect(popover).toHaveStyle({ top: '100px', left: '484px' });
    });

    it.each([
      { name: '시장성', card: '시장성', back: '시장성 상세' },
      { name: '고객 기회', card: /고객 기회/, back: '고객 기회 근거' },
    ])(
      '팝오버가 열린 채 $name 상세로 이동하면 팝오버가 닫히고, 뒤로 돌아와도 다시 열려 있지 않다',
      async ({ card, back }) => {
        const user = userEvent.setup();
        render(
          <InformationRightSidebar
            {...defaultProps}
            marketDetail={marketDetail}
            customerOpportunityDetail={customerOpportunityDetail}
          />
        );

        await user.click(screen.getByRole('button', { name: '전체보기' }));
        expect(
          screen.getByRole('dialog', { name: '댓글' })
        ).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: card }));
        expect(
          screen.queryByRole('dialog', { name: '댓글' })
        ).not.toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: back }));
        expect(screen.getByText('조사 우선 순위')).toBeInTheDocument();
        expect(
          screen.queryByRole('dialog', { name: '댓글' })
        ).not.toBeInTheDocument();
      }
    );
  });

  it('variant="trendMap"(기본값)이면 루트에 w-[501px], rounded-lg 클래스가 적용된다', () => {
    const { container } = render(<InformationRightSidebar {...defaultProps} />);

    expect(container.firstChild).toHaveClass('w-[501px]', 'rounded-lg');
  });

  it('variant="list"이면 루트에 w-full, h-full, justify-between 클래스가 적용된다', () => {
    const { container } = render(
      <InformationRightSidebar {...defaultProps} variant="list" />
    );

    expect(container.firstChild).toHaveClass(
      'w-full',
      'h-full',
      'justify-between'
    );
  });

  it('hashtags 배열의 각 항목이 # 접두사와 함께 렌더된다', () => {
    render(
      <InformationRightSidebar
        {...defaultProps}
        hashtags={['가전', 'AI', '트렌드']}
      />
    );

    expect(screen.getByText('가전')).toBeInTheDocument();
    expect(screen.getByText('AI')).toBeInTheDocument();
    expect(screen.getByText('트렌드')).toBeInTheDocument();
  });

  it('hashtags가 빈 배열이면 해시태그 영역에 아무 항목도 렌더되지 않는다', () => {
    const { container } = render(
      <InformationRightSidebar {...defaultProps} hashtags={[]} />
    );

    const hashtagMarkers = Array.from(
      container.querySelectorAll('span')
    ).filter((span) => span.textContent === '#');
    expect(hashtagMarkers).toHaveLength(0);
  });

  it('latestComment가 있으면 닉네임/날짜/내용이 렌더된다', () => {
    render(
      <InformationRightSidebar
        {...defaultProps}
        latestComment={{
          id: '1',
          nickname: '김철수',
          date: '2024.01.01',
          content: '좋은 정보네요',
        }}
      />
    );

    expect(screen.getByText('김철수')).toBeInTheDocument();
    expect(screen.getByText('2024.01.01')).toBeInTheDocument();
    expect(screen.getByText('좋은 정보네요')).toBeInTheDocument();
  });

  it('latestComment가 undefined이면 댓글 미리보기 섹션이 렌더되지 않는다', () => {
    render(
      <InformationRightSidebar {...defaultProps} latestComment={undefined} />
    );

    expect(screen.queryByText('2024.01.01')).not.toBeInTheDocument();
  });

  it('latestComment.content에 "@닉네임" 패턴이 있으면 강조(font-bold) span으로 렌더된다', () => {
    render(
      <InformationRightSidebar
        {...defaultProps}
        latestComment={{
          id: '1',
          nickname: '김철수',
          date: '2024.01.01',
          content: '@영희 안녕하세요',
        }}
      />
    );

    expect(screen.getByText('@영희')).toHaveClass('font-bold');
  });

  it('latestComment.content에 @멘션이 없으면 강조 span 없이 그대로 렌더된다', () => {
    const { container } = render(
      <InformationRightSidebar
        {...defaultProps}
        latestComment={{
          id: '1',
          nickname: '김철수',
          date: '2024.01.01',
          content: '좋은 정보네요',
        }}
      />
    );

    expect(screen.getByText('좋은 정보네요')).toBeInTheDocument();
    expect(container.querySelector('.font-bold')).not.toBeInTheDocument();
  });

  it('"전체보기" 버튼 클릭 시 onViewAllCommentsClick이 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleViewAllCommentsClick = vi.fn();
    render(
      <InformationRightSidebar
        {...defaultProps}
        onViewAllCommentsClick={handleViewAllCommentsClick}
      />
    );

    await user.click(screen.getByRole('button', { name: '전체보기' }));

    expect(handleViewAllCommentsClick).toHaveBeenCalledTimes(1);
  });

  it('전체보기 모달에서 입력 후 전송하면 onCommentSubmit이 입력값과 onSuccess로 호출되고 입력창은 그대로다', async () => {
    const user = userEvent.setup();
    const handleCommentSubmit = vi.fn();
    render(
      <InformationRightSidebar
        {...defaultProps}
        onCommentSubmit={handleCommentSubmit}
      />
    );

    await user.click(screen.getByRole('button', { name: '전체보기' }));
    await user.type(screen.getByRole('textbox'), '새 코멘트');
    await user.click(screen.getByRole('button', { name: '댓글 전송' }));

    expect(handleCommentSubmit).toHaveBeenCalledExactlyOnceWith(
      '새 코멘트',
      expect.any(Function)
    );
    expect(screen.getByRole('textbox')).toHaveValue('새 코멘트');
  });

  it('onCommentSubmit이 넘겨준 onSuccess를 호출하면 입력창이 비워진다', async () => {
    const user = userEvent.setup();
    const handleCommentSubmit = vi.fn();
    render(
      <InformationRightSidebar
        {...defaultProps}
        onCommentSubmit={handleCommentSubmit}
      />
    );
    await user.click(screen.getByRole('button', { name: '전체보기' }));
    await user.type(screen.getByRole('textbox'), '새 코멘트');
    await user.click(screen.getByRole('button', { name: '댓글 전송' }));

    const [, onSuccess] = handleCommentSubmit.mock.calls[0];
    act(() => onSuccess());

    expect(screen.getByRole('textbox')).toHaveValue('');
  });

  it('onCommentSubmit이 없으면 전송을 눌러도 에러 없이 입력값이 유지된다', async () => {
    const user = userEvent.setup();
    render(<InformationRightSidebar {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: '전체보기' }));
    await user.type(screen.getByRole('textbox'), '새 코멘트');
    await user.click(screen.getByRole('button', { name: '댓글 전송' }));

    expect(screen.getByRole('textbox')).toHaveValue('새 코멘트');
  });

  it('북마크 아이콘 버튼 클릭 시 onBookmarkClick이 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleBookmarkClick = vi.fn();
    render(
      <InformationRightSidebar
        {...defaultProps}
        onBookmarkClick={handleBookmarkClick}
      />
    );

    await user.click(screen.getByRole('button', { name: '북마크 추가' }));

    expect(handleBookmarkClick).toHaveBeenCalledTimes(1);
  });

  it('className prop 전달 시 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    const { container } = render(
      <InformationRightSidebar {...defaultProps} className="custom-class" />
    );

    expect(container.firstChild).toHaveClass('custom-class');
    expect(container.firstChild).toHaveClass('flex');
  });
});
