import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import CloseIcon from '@/assets/icons/CloseM.svg?react';
import { IconButton } from '@/components/IconButton';
import { MentionText } from '@/components/MentionText';
import type { BusinessDivision } from '@/types/businessDivision';
import { cn } from '@/utils/cn';
import { formatScore } from '@/utils/formatNumber';
import {
  CustomerOpportunityCard,
  type CustomerOpportunitySummary,
} from './CustomerOpportunityCard';
import {
  CustomerOpportunityDetailPanel,
  type CustomerOpportunityDetail,
} from './CustomerOpportunityDetailPanel';
import { HashtagList } from './HashtagList';
import {
  LgOpportunityCard,
  type LgOpportunitySummary,
} from './LgOpportunityCard';
import {
  LgOpportunityDetailPanel,
  type LgOpportunityDetail,
} from './LgOpportunityDetailPanel';
import { MarketCard, type MarketSummary } from './MarketCard';
import { MarketDetailPanel, type MarketDetail } from './MarketDetailPanel';
import { ModalComment, type CommentItem } from './ModalComment';
import { SingleBadge } from '@/components/SingleBadge';
import { InformationRightSidebarSkeleton } from './skeleton/InformationRightSidebarSkeleton';

type InformationRightSidebarVariant = 'trendMap' | 'list';

type DetailView = 'market' | 'customerOpportunity' | 'lgOpportunity';

const COMMENT_POPOVER_GAP = 16;

type LatestComment = {
  id: string;
  nickname: string;
  date: string;
  content: string;
};

type InformationRightSidebarBaseProps = {
  variant?: InformationRightSidebarVariant;
  className?: string;
};

// isLoading이면 스켈레톤만 그리므로 나머지 데이터 props를 요구하지 않는다(빈 값을 지어내지 않기 위함)
type InformationRightSidebarProps =
  | (InformationRightSidebarBaseProps & { isLoading: true })
  | (InformationRightSidebarBaseProps & {
      isLoading?: false;
      businessDivision: BusinessDivision;
      title: string;
      priorityScore: number | null;
      /** 잠정평가 문구. 비교 불가일 때는 그 사유가 온다 */
      provisionalSummary: string | null;
      hashtags: string[];
      market: MarketSummary;
      /** 주면 시장성 카드를 눌러 시장성 상세 화면으로 전환할 수 있다 */
      marketDetail?: MarketDetail;
      customerOpportunity: CustomerOpportunitySummary;
      /** 주면 고객 기회 카드를 눌러 고객 기회 상세 화면으로 전환할 수 있다 */
      customerOpportunityDetail?: CustomerOpportunityDetail;
      lgOpportunity: LgOpportunitySummary;
      /** 주면 LG 기회도 카드를 눌러 LG 기회도 상세 화면으로 전환할 수 있다 */
      lgOpportunityDetail?: LgOpportunityDetail;
      commentCount: number;
      /** "전체보기"로 여는 ModalComment에 표시할, 이 블록 자신의 코멘트 목록 */
      comments: CommentItem[];
      latestComment?: LatestComment;
      onViewAllCommentsClick?: () => void;
      /** 코멘트 전송 — 입력창은 호출 측이 성공했을 때 onSuccess를 불러야 비워진다 */
      onCommentSubmit?: (content: string, onSuccess: () => void) => void;
      bookmarked?: boolean;
      onBookmarkClick?: () => void;
      onClose?: () => void;
    });

export function InformationRightSidebar(props: InformationRightSidebarProps) {
  const { variant = 'trendMap', className } = props;
  const isList = variant === 'list';
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const [commentValue, setCommentValue] = useState('');
  const [openDetail, setOpenDetail] = useState<DetailView | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [commentPopoverPosition, setCommentPopoverPosition] = useState({
    top: 0,
    left: 0,
  });

  // 스크롤 컨테이너 안에서는 왼쪽 밖으로 튀어나가는 ModalComment가 잘리므로 body로 포털해 fixed로 띄우고,
  // sidebar의 위·왼쪽 바깥 경계를 직접 계산한다
  const updateCommentPopoverPosition = useCallback(() => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCommentPopoverPosition({
      top: rect.top,
      left: rect.left - COMMENT_POPOVER_GAP,
    });
  }, []);

  // 열려 있는 동안 스크롤·리사이즈를 따라간다 (scroll은 버블링하지 않아 capture로 받는다)
  useEffect(() => {
    if (!isCommentModalOpen) return;
    window.addEventListener('scroll', updateCommentPopoverPosition, true);
    window.addEventListener('resize', updateCommentPopoverPosition);
    return () => {
      window.removeEventListener('scroll', updateCommentPopoverPosition, true);
      window.removeEventListener('resize', updateCommentPopoverPosition);
    };
  }, [isCommentModalOpen, updateCommentPopoverPosition]);

  // 상세 화면으로 가면 코멘트 행이 사라지므로 팝오버도 닫는다
  const openDetailView = (detailView: DetailView) => {
    setIsCommentModalOpen(false);
    setOpenDetail(detailView);
  };

  // 메인·상세 화면이 같은 구조의 DOM이라 전환 시 스크롤 컨테이너가 재사용되어 스크롤 위치가 유지되므로, 전환마다 최상단으로 되돌린다
  useEffect(() => {
    scrollAreaRef.current?.scrollTo(0, 0);
  }, [openDetail]);

  const containerClassName = cn(
    // 같은 우측 패널(BookmarkRightSidebar 등)과 동일한 Figma 그림자 값
    'bg-background-normal border-border-secondary flex flex-col items-center gap-7 border-l px-5 py-6 drop-shadow-[0px_4px_14.15px_rgba(14,15,17,0.15)]',
    isList ? 'h-full w-full justify-between' : 'w-[501px] rounded-lg',
    className
  );
  // 내용이 바깥 div의 높이(trendMap max-h / list h-full)를 넘으면 이 영역이 스크롤된다.
  // -mx-5/px-5로 sidebar의 px-5를 상쇄해, 스크롤 영역의 바깥 경계를 sidebar 바깥 경계와 맞춘다
  // (안쪽 요소가 패딩 쪽으로 튀어나가도 잘리지 않게). 스크롤바는 숨겨 Figma 폭이 밀리지 않게 한다.
  const scrollAreaClassName =
    'scrollbar-none -mx-5 min-h-0 self-stretch overflow-y-auto px-5';

  if (props.isLoading) {
    return (
      <InformationRightSidebarSkeleton
        variant={variant}
        className={className}
      />
    );
  }

  const {
    businessDivision,
    title,
    priorityScore,
    provisionalSummary,
    hashtags,
    market,
    marketDetail,
    customerOpportunity,
    customerOpportunityDetail,
    lgOpportunity,
    lgOpportunityDetail,
    commentCount,
    comments,
    latestComment,
    onViewAllCommentsClick,
    onCommentSubmit,
    bookmarked = false,
    onBookmarkClick,
    onClose,
  } = props;

  if (openDetail === 'market' && marketDetail) {
    return (
      <div className={containerClassName}>
        <div ref={scrollAreaRef} className={scrollAreaClassName}>
          <MarketDetailPanel
            title={title}
            hashtags={hashtags}
            market={market}
            detail={marketDetail}
            onBack={() => setOpenDetail(null)}
            onClose={onClose}
          />
        </div>
      </div>
    );
  }

  if (openDetail === 'customerOpportunity' && customerOpportunityDetail) {
    return (
      <div className={containerClassName}>
        <div ref={scrollAreaRef} className={scrollAreaClassName}>
          <CustomerOpportunityDetailPanel
            title={title}
            hashtags={hashtags}
            score={customerOpportunity.score}
            detail={customerOpportunityDetail}
            onBack={() => setOpenDetail(null)}
            onClose={onClose}
          />
        </div>
      </div>
    );
  }

  if (openDetail === 'lgOpportunity' && lgOpportunityDetail) {
    return (
      <div className={containerClassName}>
        <div ref={scrollAreaRef} className={scrollAreaClassName}>
          <LgOpportunityDetailPanel
            title={title}
            hashtags={hashtags}
            lgOpportunity={lgOpportunity}
            detail={lgOpportunityDetail}
            onBack={() => setOpenDetail(null)}
            onClose={onClose}
          />
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={containerClassName}>
      <div
        ref={scrollAreaRef}
        className={cn(scrollAreaClassName, 'flex flex-col gap-5')}
      >
        <div className="flex w-full flex-col gap-4">
          <div className="flex w-full flex-col gap-2">
            <div className="flex w-full items-center justify-between">
              <SingleBadge
                businessDivision={businessDivision}
                size="S"
                tone="Strong"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="닫기"
                className="text-foreground-secondary-lighter hover:cursor-pointer"
              >
                <CloseIcon aria-hidden="true" className="size-5" />
              </button>
            </div>
            <div className="flex w-full flex-col gap-1">
              <div className="flex w-full items-center gap-1">
                <p className="text-title-1 text-foreground-normal min-w-0">
                  {title}
                </p>
                <IconButton
                  selected={bookmarked}
                  onClick={onBookmarkClick}
                  aria-label={bookmarked ? '북마크 해제' : '북마크 추가'}
                  aria-pressed={bookmarked}
                  className="shrink-0 cursor-pointer"
                />
              </div>
              <HashtagList hashtags={hashtags} />
            </div>
          </div>
          <div className="border-border-secondary flex w-full items-center gap-5 border-y px-3 py-4">
            <div className="flex shrink-0 flex-col gap-1">
              <p className="text-title-5 text-foreground-secondary">
                조사 우선 순위
              </p>
              <p className="text-foreground-primary leading-m font-b text-[28px]">
                {formatScore(priorityScore)}
              </p>
            </div>
            <div className="bg-border-tetiary h-11 w-px shrink-0" />
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
              <p className="text-title-6 text-foreground-secondary">잠정평가</p>
              <p className="text-foreground-secondary-lighter leading-xl text-[13px]">
                {provisionalSummary ?? '-'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-3">
          <MarketCard
            market={market}
            onClick={marketDetail ? () => openDetailView('market') : undefined}
          />
          <CustomerOpportunityCard
            customerOpportunity={customerOpportunity}
            onClick={
              customerOpportunityDetail
                ? () => openDetailView('customerOpportunity')
                : undefined
            }
          />
          <LgOpportunityCard
            lgOpportunity={lgOpportunity}
            onClick={
              lgOpportunityDetail
                ? () => openDetailView('lgOpportunity')
                : undefined
            }
          />
        </div>

        <div className="border-background-secondary flex w-full flex-col gap-3 border-t pt-3">
          <div
            className={cn(
              '-mx-2 flex items-center justify-between px-2 py-1.5',
              isCommentModalOpen && 'bg-background-secondary rounded-lg'
            )}
          >
            <div className="text-body-4 text-foreground-normal flex items-center gap-1">
              <span>코멘트</span>
              <span className="text-title-6">{commentCount}개</span>
            </div>
            <button
              type="button"
              onClick={() => {
                updateCommentPopoverPosition();
                setIsCommentModalOpen((prev) => !prev);
                onViewAllCommentsClick?.();
              }}
              className="text-body-4 text-foreground-secondary underline hover:cursor-pointer"
            >
              전체보기
            </button>
          </div>
          {isCommentModalOpen &&
            createPortal(
              // left는 sidebar 왼쪽 경계이므로 자기 폭만큼 -translate-x-full로 당겨 오른쪽 끝을 맞춘다
              <div
                className="fixed z-50 -translate-x-full"
                style={commentPopoverPosition}
              >
                <ModalComment
                  commentCount={commentCount}
                  comments={comments}
                  value={commentValue}
                  onChange={setCommentValue}
                  onSubmit={() =>
                    onCommentSubmit?.(commentValue, () => setCommentValue(''))
                  }
                  className="max-h-[737px]"
                />
              </div>,
              document.body
            )}
          {latestComment && (
            <div className="flex w-full items-start gap-2">
              <div className="bg-background-normal-inverse flex size-8 shrink-0 items-center justify-center rounded-full">
                <span className="text-caption-1 text-foreground-normal-reverse">
                  {latestComment.nickname.charAt(0)}
                </span>
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex items-end gap-1">
                  <p className="text-title-6 text-foreground-normal">
                    {latestComment.nickname}
                  </p>
                  <p className="text-body-5 text-foreground-tetiary-lighter">
                    {latestComment.date}
                  </p>
                </div>
                <p className="text-body-4 text-foreground-secondary line-clamp-2">
                  <MentionText text={latestComment.content} />
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
