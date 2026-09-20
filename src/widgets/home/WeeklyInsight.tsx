import { TextType } from '@/components/effects/TextType';
import { HOME_REVEAL_DURATION } from '@/constants/homeReveal';
import { cn } from '@/utils/cn';

export type WeeklyInsightProps = {
  title: string;
  description: string;
  className?: string;
};

export function WeeklyInsight({
  title,
  description,
  className,
}: WeeklyInsightProps) {
  return (
    <div
      className={cn(
        'bg-background-normal flex w-full flex-col gap-6 rounded-t-2xl px-6 pt-5 pb-4',
        className
      )}
    >
      <p className="text-title-1 text-foreground-secondary w-full">{title}</p>
      <p className="text-body-3 text-foreground-secondary-lighter w-full">
        <TextType
          text={description}
          duration={HOME_REVEAL_DURATION}
          showCursor={false}
        />
      </p>
    </div>
  );
}
