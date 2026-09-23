import { SingleBadge } from '@/components/SingleBadge';
import type { BusinessDivision } from '@/types/businessDivision';
import { cn } from '@/utils/cn';

type HoverInformationProps = {
  businessDivision: BusinessDivision;
  score: number | null;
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
        'bg-background-secondary-inverse flex w-[562.5px] flex-col gap-3 rounded-[18px] px-9.75 py-6.75',
        className
      )}
    >
      <div className="flex w-full items-center justify-between">
        <SingleBadge
          businessDivision={businessDivision}
          size="M"
          tone="Strong"
        />
        <p className="text-foreground-normal-reverse text-[27px] font-semibold">
          {score != null ? `${Math.floor(score)}점` : '미산출'}
        </p>
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="text-foreground-normal-reverse text-[24px] font-semibold">
          {title}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {hashtags.map((hashtag, index) => (
            <span
              key={`${index}-${hashtag}`}
              className="text-foreground-tetiary text-[21px] whitespace-nowrap"
            >
              #{hashtag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
