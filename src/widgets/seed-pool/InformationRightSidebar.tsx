import { useState } from 'react';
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
import {
  LgOpportunityCard,
  type LgOpportunitySummary,
} from './LgOpportunityCard';
import { MarketCard, type MarketSummary } from './MarketCard';
import { MarketDetailPanel, type MarketDetail } from './MarketDetailPanel';
import { ModalComment, type CommentItem } from './ModalComment';
import { SingleBadge } from '@/components/SingleBadge';

type InformationRightSidebarVariant = 'trendMap' | 'list';

type LatestComment = {
  id: string;
  nickname: string;
  date: string;
  content: string;
};

type InformationRightSidebarProps = {
  variant?: InformationRightSidebarVariant;
  businessDivision: BusinessDivision;
  title: string;
  /** 조사 우선 순위 점수. 소수로 와도 정수로 반올림해 보여준다 */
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
  commentCount: number;
  /** "전체보기"로 여는 ModalComment에 표시할, 이 블록 자신의 코멘트 목록 */
  comments: CommentItem[];
  latestComment?: LatestComment;
  onViewAllCommentsClick?: () => void;
  bookmarked?: boolean;
  onBookmarkClick?: () => void;
  onClose?: () => void;
  className?: string;
};

export function InformationRightSidebar({
  variant = 'trendMap',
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
  commentCount,
  comments,
  latestComment,
  onViewAllCommentsClick,
  bookmarked = false,
  onBookmarkClick,
  onClose,
  className,
}: InformationRightSidebarProps) {
  const isList = variant === 'list';
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const [commentValue, setCommentValue] = useState('');
  const [openDetail, setOpenDetail] = useState<
    'market' | 'customerOpportunity' | null
  >(null);

  const containerClassName = cn(
    // 같은 우측 패널(BookmarkRightSidebar 등)과 동일한 Figma 그림자 값
    'bg-background-normal border-border-secondary flex flex-col items-center gap-7 border-l px-5 py-6 drop-shadow-[0px_4px_14.15px_rgba(14,15,17,0.15)]',
    isList ? 'h-full w-full justify-between' : 'w-[501px] rounded-lg',
    className
  );

  if (openDetail === 'market' && marketDetail) {
    return (
      <div className={containerClassName}>
        <MarketDetailPanel
          title={title}
          hashtags={hashtags}
          market={market}
          detail={marketDetail}
          onBack={() => setOpenDetail(null)}
          onClose={onClose}
        />
      </div>
    );
  }

  if (openDetail === 'customerOpportunity' && customerOpportunityDetail) {
    return (
      <div className={containerClassName}>
        <CustomerOpportunityDetailPanel
          title={title}
          hashtags={hashtags}
          score={customerOpportunity.score}
          detail={customerOpportunityDetail}
          onBack={() => setOpenDetail(null)}
          onClose={onClose}
        />
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      <div className="flex w-full flex-col gap-5">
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
                  className="shrink-0"
                />
              </div>
              <div className="leading-xl flex items-center gap-1 text-[13px]">
                {hashtags.map((hashtag, index) => (
                  <span
                    key={`${index}-${hashtag}`}
                    className="inline-flex items-center"
                  >
                    <span className="text-foreground-tetiary">#</span>
                    <span className="text-foreground-secondary-lighter">
                      {hashtag}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="border-border-secondary flex w-full items-center gap-5 border-y px-3 py-4">
            <div className="flex shrink-0 flex-col gap-1">
              <p className="text-title-5 text-foreground-secondary">
                조사 우선 순위
              </p>
              <p className="text-foreground-primary leading-m font-b text-[28px]">
                {formatScore(priorityScore, 0)}
              </p>
            </div>
            <div className="bg-border-tetiary h-11 w-px shrink-0" />
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
              <p className="text-title-6 text-foreground-secondary">잠정평가</p>
              {provisionalSummary && (
                <p className="text-foreground-secondary-lighter leading-xl text-[13px]">
                  {provisionalSummary}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-3">
          <MarketCard
            market={market}
            onClick={marketDetail ? () => setOpenDetail('market') : undefined}
          />
          <CustomerOpportunityCard
            customerOpportunity={customerOpportunity}
            onClick={
              customerOpportunityDetail
                ? () => setOpenDetail('customerOpportunity')
                : undefined
            }
          />
          <LgOpportunityCard lgOpportunity={lgOpportunity} />
        </div>

        <div className="border-background-secondary flex w-full flex-col gap-3 border-t pt-3">
          {/* -mx-5/px-5로 sidebar의 px-5를 상쇄해, 이 wrapper의 바깥 경계가 sidebar 자체의 바깥 경계와 정확히 일치하도록 만든다 (ModalComment의 8px 겹침 기준을 row가 아닌 sidebar로 잡기 위함). */}
          <div className="relative -mx-5 px-5">
            <div
              className={cn(
                '-mx-2 flex w-full items-center justify-between px-2 py-1.5',
                isCommentModalOpen && 'bg-background-secondary rounded-lg'
              )}
            >
              <div className="text-body-4 text-foreground-normal flex items-center gap-1">
                <span>코멘트</span>
                <span className="text-title-6">{commentCount}개</span>
              </div>
              {commentCount > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setIsCommentModalOpen((prev) => !prev);
                    onViewAllCommentsClick?.();
                  }}
                  className="text-body-4 text-foreground-secondary underline hover:cursor-pointer"
                >
                  전체보기
                </button>
              )}
            </div>
            {isCommentModalOpen && (
              // 꼬리 중심(top-1/2 -translate-y-11)은 위 row와 같은 높이를 공유하는 이 wrapper 기준이라 그대로 유지된다.
              // left는 ModalComment 오른쪽 끝(369px) 기준이 아니라, 꼬리 clip-path 꼭짓점(box 밖으로 약 25.4px 튀어나옴)이
              // sidebar 바깥 경계와 8px 겹치도록 역산한 -386px로 고정.
              <ModalComment
                commentCount={commentCount}
                comments={comments}
                value={commentValue}
                onChange={setCommentValue}
                onSubmit={() => setCommentValue('')}
                className="absolute top-1/2 -left-96.5 z-10 max-h-[737px] -translate-y-11"
              />
            )}
          </div>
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
