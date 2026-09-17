import { ShimmerBar } from '@/widgets/home/skeleton/ShimmerBar';
import { cn } from '@/utils/cn';

const SKELETON_ROW_COUNT = 8;

type TopRankingSkeletonProps = {
  className?: string;
};

export function TopRankingSkeleton({ className }: TopRankingSkeletonProps) {
  return (
    <div
      className={cn(
        'bg-background-normal flex w-121 flex-col items-center justify-center rounded-[18px] px-6 py-5',
        className
      )}
    >
      <div className="flex w-full items-center justify-between">
        <div className="flex w-28 flex-col items-start gap-[5px]">
          <ShimmerBar className="h-7 w-16" />
          <ShimmerBar className="h-6 w-full" />
        </div>
        <ShimmerBar className="h-12 w-40 rounded-md" />
      </div>
      <div className="flex w-full flex-1 flex-col items-start justify-end">
        {Array.from({ length: SKELETON_ROW_COUNT }).map((_, index) => (
          <div
            key={index}
            className="flex w-full items-center gap-2.5 rounded px-4 py-2"
          >
            <div className="flex w-29 shrink-0 items-center gap-3">
              <ShimmerBar className="h-6 w-4 shrink-0" />
              <ShimmerBar className="h-5 min-w-0 flex-1" />
            </div>
            <ShimmerBar className="h-5 min-w-0 flex-1 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
