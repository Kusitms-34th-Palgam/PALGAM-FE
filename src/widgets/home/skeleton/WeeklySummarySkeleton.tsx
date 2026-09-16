import { ShimmerBar } from '@/widgets/home/skeleton/ShimmerBar';
import { cn } from '@/utils/cn';

const METRIC_CARD_COUNT = 3;

type WeeklySummarySkeletonProps = {
  className?: string;
};

export function WeeklySummarySkeleton({
  className,
}: WeeklySummarySkeletonProps) {
  return (
    <div className={cn('flex w-[638px] flex-col gap-0.5', className)}>
      <div className="bg-background-normal flex w-full flex-col gap-6 rounded-t-2xl px-6 pt-5 pb-4">
        <ShimmerBar className="h-7 w-40" />
        <div className="flex flex-col gap-2">
          <ShimmerBar className="h-4 w-full" />
          <ShimmerBar className="h-4 w-full" />
          <ShimmerBar className="h-4 w-2/3" />
        </div>
      </div>
      <div className="flex w-full items-center gap-0.5">
        {Array.from({ length: METRIC_CARD_COUNT }).map((_, index) => (
          <div
            key={index}
            className="bg-background-normal flex h-[162px] w-[211.333px] flex-col items-start overflow-clip px-6 py-4"
          >
            <ShimmerBar className="h-[22px] w-[72px] rounded-full" />
            <div className="flex min-h-px w-full flex-[1_0_0] flex-col items-start justify-end gap-1">
              <ShimmerBar className="h-9 w-16" />
              <div className="flex items-center gap-2">
                <ShimmerBar className="h-4 w-16" />
                <ShimmerBar className="h-5 w-12" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-background-normal flex flex-col gap-4 rounded-b-2xl px-6 py-5">
        <ShimmerBar className="h-5 w-32" />
        <ShimmerBar className="h-7 w-full rounded-md" />
      </div>
    </div>
  );
}
