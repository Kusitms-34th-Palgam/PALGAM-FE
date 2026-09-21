import { SingleBadge } from '@/components/SingleBadge';
import type { BusinessDivision } from '@/types/businessDivision';
import { cn } from '@/utils/cn';

type HoverInformationProps = {
  businessDivision: BusinessDivision;
  score: number;
  title: string;
  hashtags: string[];
  className?: string;
};

export function HoverInformation({
  businessDivision,
  score,
  title,
  hashtags,
  className,
}: HoverInformationProps) {
  return (
    <div
      className={cn(
        'bg-background-normal-inverse-alpha-50 flex w-[375px] flex-col gap-2 rounded-xl px-6.5 py-4.5',
        className
      )}
    >
      <div className="flex w-full items-center justify-between">
        <SingleBadge
          businessDivision={businessDivision}
          size="S"
          tone="Strong"
        />
        <p className="text-title-2 text-foreground-normal-reverse font-semibold">
          {score}점
        </p>
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-title-3 text-foreground-normal-reverse font-semibold">
          {title}
        </p>
        <div className="flex flex-wrap gap-1">
          {hashtags.map((hashtag, index) => (
            <span
              key={`${index}-${hashtag}`}
              className="text-body-4 text-foreground-tetiary whitespace-nowrap"
            >
              #{hashtag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
