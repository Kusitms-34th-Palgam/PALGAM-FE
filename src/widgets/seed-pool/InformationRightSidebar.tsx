import { useState } from 'react';
import InfoIcon from '@/assets/icons/InfoL.svg?react';
import { Badge } from '@/components/Badge';
import { BulletList, type BulletItem } from '@/components/BulletList';
import { IconButton } from '@/components/IconButton';
import { MentionText } from '@/components/MentionText';
import type { BusinessDivision } from '@/types/businessDivision';
import { cn } from '@/utils/cn';
import { ModalComment, type CommentItem } from './ModalComment';
import { ModalScore } from './ModalScore';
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
  score: number;
  repeatabilityScore: number;
  growthScore: number;
  sourceDiversityScore: number;
  hashtags: string[];
  commentCount: number;
  /** "전체보기"로 여는 ModalComment에 표시할, 이 블록 자신의 코멘트 목록 */
  comments: CommentItem[];
  latestComment?: LatestComment;
  onViewAllCommentsClick?: () => void;
  /** 코멘트 전송 — 입력창은 호출 측이 성공했을 때 onSuccess를 불러야 비워진다 */
  onCommentSubmit?: (content: string, onSuccess: () => void) => void;
  /** 셋 다 없으면 LG Connection 박스를 렌더하지 않는다 — 백엔드 필드 미확정 */
  connectionBadgeText?: string;
  technology?: string;
  product?: string;
  whyTrending: BulletItem[];
  /** 없으면 Competitor & Startup 박스를 렌더하지 않는다 — 백엔드 필드 미확정 */
  competitorStartup?: BulletItem[];
  bookmarked?: boolean;
  onBookmarkClick?: () => void;
  className?: string;
};

export function InformationRightSidebar({
  variant = 'trendMap',
  businessDivision,
  title,
  score,
  repeatabilityScore,
  growthScore,
  sourceDiversityScore,
  hashtags,
  commentCount,
  comments,
  latestComment,
  onViewAllCommentsClick,
  onCommentSubmit,
  connectionBadgeText,
  technology,
  product,
  whyTrending,
  competitorStartup,
  bookmarked = false,
  onBookmarkClick,
  className,
}: InformationRightSidebarProps) {
  const isList = variant === 'list';
  const hasConnection = Boolean(connectionBadgeText || technology || product);
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const [commentValue, setCommentValue] = useState('');

  return (
    <div
      className={cn(
        // 같은 우측 패널(BookmarkRightSidebar 등)과 동일한 Figma 그림자 값
        'bg-background-normal border-border-secondary flex flex-col items-center gap-7 border-l px-5 py-6 drop-shadow-[0px_4px_14.15px_rgba(14,15,17,0.15)]',
        isList ? 'h-full w-full justify-between' : 'w-[501px] rounded-lg',
        className
      )}
    >
      <div className="flex w-full flex-col gap-5">
        <div className="border-border-secondary flex w-full flex-col gap-2 border-b pb-3">
          <div className="flex w-full items-center justify-between">
            <SingleBadge
              businessDivision={businessDivision}
              size="S"
              tone="Strong"
            />
            <IconButton
              selected={bookmarked}
              onClick={onBookmarkClick}
              aria-label={bookmarked ? '북마크 해제' : '북마크 추가'}
              aria-pressed={bookmarked}
            />
          </div>
          <div className="flex w-full flex-col gap-2">
            <p className="text-title-2 text-foreground-normal">{title}</p>
            {/* -mx-5/px-5로 sidebar의 px-5를 상쇄해, 이 wrapper의 바깥 경계가 sidebar 자체의 바깥 경계와 정확히 일치하도록 만든다 (ModalScore의 8px 겹침 기준을 div가 아닌 sidebar로 잡기 위함). */}
            <div className="group relative -mx-5 px-5">
              <div className="group-hover:bg-background-secondary -mx-2 flex w-fit items-center gap-1 px-2 py-1.5 group-hover:rounded-lg">
                <span className="text-title-1 text-foreground-primary underline">
                  {score}점
                </span>
                <InfoIcon
                  aria-hidden="true"
                  className="text-foreground-tetiary size-4"
                />
              </div>
              {/* left는 ModalScore 꼬리 clip-path 꼭짓점(box 밖으로 약 28.4px 튀어나옴)이 sidebar 바깥 경계와 8px 겹치도록 역산한 -388px로 고정. 세로는 ModalScore 내부 꼬리가 이미 자체 중앙 정렬이라 박스만 div 중앙에 맞추면 된다. z-20은 ModalComment(z-10)보다 위에 뜨도록. */}
              <ModalScore
                trustScore={score}
                repeatabilityScore={repeatabilityScore}
                growthScore={growthScore}
                sourceDiversityScore={sourceDiversityScore}
                className="absolute top-1/2 -left-97 z-20 hidden -translate-y-1/2 group-hover:flex"
              />
            </div>
            <div className="text-body-4 text-foreground-secondary-lighter flex items-center gap-2">
              {hashtags.map((hashtag, index) => (
                <span
                  key={`${index}-${hashtag}`}
                  className="inline-flex items-center"
                >
                  <span className="text-foreground-tetiary">#</span>
                  {hashtag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-border-secondary flex w-full flex-col gap-3 border-b pb-3">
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
                  className="text-body-4 text-foreground-primary underline hover:cursor-pointer"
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
                onSubmit={() =>
                  onCommentSubmit?.(commentValue, () => setCommentValue(''))
                }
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

        <div className="flex w-full flex-col gap-3">
          {hasConnection && (
            <div className="bg-background-primary-lighter flex w-full flex-col gap-2 rounded-lg p-3">
              <div className="flex w-full items-center justify-between">
                <p className="text-body-4 text-foreground-tetiary flex-1">
                  LG Connection
                </p>
                {connectionBadgeText && (
                  <Badge size="S">{connectionBadgeText}</Badge>
                )}
              </div>
              <div className="flex w-full flex-col gap-1">
                <div className="flex w-full items-center gap-3">
                  <p className="text-body-4 text-foreground-tetiary shrink-0 whitespace-nowrap">
                    보유 기술
                  </p>
                  <p className="text-body-3 text-foreground-secondary min-w-0 flex-1">
                    {technology}
                  </p>
                </div>
                <div className="flex w-full items-center gap-3">
                  <p className="text-body-4 text-foreground-tetiary shrink-0 whitespace-nowrap">
                    보유 제품
                  </p>
                  <p className="text-body-3 text-foreground-secondary min-w-0 flex-1">
                    {product}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-background-secondary flex w-full flex-col gap-2 rounded-lg p-3">
            <p className="text-body-4 text-foreground-tetiary w-full">
              Why Trending
            </p>
            <BulletList items={whyTrending} />
          </div>

          {competitorStartup && (
            <div className="bg-background-secondary flex w-full flex-col gap-2 rounded-lg p-3">
              <p className="text-body-4 text-foreground-tetiary w-full">
                {`Competitor & Startup`}
              </p>
              <BulletList items={competitorStartup} />
            </div>
          )}
        </div>
      </div>

      <p className="text-body-5 text-foreground-tetiary text-center">
        빈 화면을 누르면 닫힙니다
      </p>
    </div>
  );
}
