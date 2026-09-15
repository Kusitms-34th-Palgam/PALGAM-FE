import ExternalLinkIcon from '@/assets/icons/ExternalLinkS.svg?react';
import InfoIcon from '@/assets/icons/InfoL.svg?react';
import { Checkbox } from '@/components/Checkbox';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { cn } from '@/utils/cn';
import { SingleBadge } from '@/components/SingleBadge';

type ComponentListProps = {
  property: SeedPoolProperty;
  title: string;
  score: number;
  hashtags: string[];
  source: string;
  date: string;
  url: string;
  select?: boolean;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
};

export function ComponentList({
  property,
  title,
  score,
  hashtags,
  source,
  date,
  url,
  select = false,
  checked = false,
  onCheckedChange,
  className,
}: ComponentListProps) {
  return (
    <div
      onClick={select ? () => onCheckedChange?.(!checked) : undefined}
      className={cn(
        'border-border-secondary flex w-full items-center gap-4 border-b px-5 py-3.5',
        'hover:bg-background-secondary active:bg-background-secondary-darker',
        select && checked ? 'bg-background-secondary' : 'bg-background-normal',
        select && 'cursor-pointer',
        className
      )}
    >
      {select && (
        <div onClick={(e) => e.stopPropagation()} className="shrink-0">
          <Checkbox checked={checked} onChange={onCheckedChange} />
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex w-full items-center justify-between">
          <SingleBadge property={property} size="S" />
          <div className="text-body-6 text-foreground-tetiary flex gap-2">
            <span>{source}</span>
            <span>{date}</span>
          </div>
        </div>
        <div className="flex w-full flex-col gap-1">
          <div className="flex items-center gap-2">
            <p className="text-title-3 text-foreground-normal min-w-0 flex-1 truncate">
              {title}
            </p>
            <div className="flex shrink-0 items-center gap-1">
              <span className="text-title-5 text-foreground-primary underline">
                {score}점
              </span>
              <InfoIcon
                aria-hidden="true"
                className="text-foreground-tetiary size-4"
              />
            </div>
          </div>
          <div className="flex w-full items-center justify-between">
            <div className="text-body-5 flex min-w-0 items-center gap-2 truncate">
              {hashtags.map((tag, index) => (
                <span key={`${index}-${tag}`} className="flex items-center">
                  <span className="text-foreground-tetiary">#</span>
                  <span className="text-foreground-secondary-lighter">
                    {tag}
                  </span>
                </span>
              ))}
            </div>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-body-6 text-foreground-tetiary flex shrink-0 items-center gap-0.5 underline"
            >
              <ExternalLinkIcon aria-hidden="true" className="size-4" />
              원문 보기
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
