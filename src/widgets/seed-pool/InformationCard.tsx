import InfoIcon from '@/assets/icons/InfoL.svg?react';
import { Badge } from '@/components/Badge';
import { BulletList, type BulletItem } from '@/components/BulletList';
import { IconButton } from '@/components/IconButton';
import { MentionText } from '@/components/MentionText';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { cn } from '@/utils/cn';
import { SingleBadge } from './SingleBadge';

type InformationCardVariant = 'trendMap' | 'list';

type LatestComment = {
  id: string;
  nickname: string;
  date: string;
  content: string;
};

type InformationCardProps = {
  variant?: InformationCardVariant;
  property: SeedPoolProperty;
  title: string;
  score: number;
  hashtags: string[];
  commentCount: number;
  latestComment?: LatestComment;
  onViewAllCommentsClick?: () => void;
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

export function InformationCard({
  variant = 'trendMap',
  property,
  title,
  score,
  hashtags,
  commentCount,
  latestComment,
  onViewAllCommentsClick,
  connectionBadgeText,
  technology,
  product,
  whyTrending,
  competitorStartup,
  bookmarked = false,
  onBookmarkClick,
  className,
}: InformationCardProps) {
  const isList = variant === 'list';
  const hasConnection = Boolean(connectionBadgeText || technology || product);

  return (
    <div
      className={cn(
        'bg-background-normal border-border-secondary flex flex-col items-center gap-7 border-l px-5 py-6 shadow-lg',
        isList ? 'h-full w-full justify-between' : 'w-[501px] rounded-lg',
        className
      )}
    >
      <div className="flex w-full flex-col gap-5">
        <div className="border-border-secondary flex w-full flex-col gap-2 border-b pb-3">
          <div className="flex w-full items-center justify-between">
            <SingleBadge property={property} size="S" tone="Strong" />
            <IconButton
              selected={bookmarked}
              onClick={onBookmarkClick}
              aria-label={bookmarked ? '북마크 해제' : '북마크 추가'}
              aria-pressed={bookmarked}
            />
          </div>
          <div className="flex w-full flex-col gap-2">
            <p className="text-title-2 text-foreground-normal">{title}</p>
            <div className="flex items-center gap-1">
              <span className="text-title-1 text-foreground-primary underline">
                {score}점
              </span>
              <InfoIcon
                aria-hidden="true"
                className="text-foreground-tetiary size-4"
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
          <div className="flex w-full items-center justify-between">
            <div className="text-body-4 text-foreground-normal flex items-center gap-1">
              <span>코멘트</span>
              <span className="text-title-6">{commentCount}개</span>
            </div>
            {commentCount > 1 && (
              <button
                type="button"
                onClick={onViewAllCommentsClick}
                className="text-body-4 text-foreground-primary underline hover:cursor-pointer"
              >
                전체보기
              </button>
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
                  <p className="text-body-4 text-foreground-secondary min-w-0 flex-1">
                    {technology}
                  </p>
                </div>
                <div className="flex w-full items-center gap-3">
                  <p className="text-body-4 text-foreground-tetiary shrink-0 whitespace-nowrap">
                    보유 제품
                  </p>
                  <p className="text-body-4 text-foreground-secondary min-w-0 flex-1">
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
