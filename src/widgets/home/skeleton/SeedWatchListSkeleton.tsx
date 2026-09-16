import { ShimmerBar } from '@/widgets/home/skeleton/ShimmerBar';
import { cn } from '@/utils/cn';

const SKELETON_ROW_COUNT = 4;

type SeedWatchListSkeletonProps = {
  className?: string;
};

export function SeedWatchListSkeleton({
  className,
}: SeedWatchListSkeletonProps) {
  return (
    <div
      className={cn(
        'flex w-109.5 flex-col rounded-[14px] bg-white px-6 py-5',
        className
      )}
    >
      <div className="flex w-full items-center justify-between gap-4">
        <ShimmerBar className="h-7 w-24" />
        <ShimmerBar className="h-12 w-40 rounded-md" />
      </div>
      <div className="flex w-full flex-1 flex-col">
        {Array.from({ length: SKELETON_ROW_COUNT }).map((_, index) => (
          <div key={index} className="flex w-full items-center gap-6 p-3.5">
            <ShimmerBar className="h-5 w-4 shrink-0" />
            <div className="flex min-w-0 flex-1 items-center gap-5">
              <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
                <ShimmerBar className="h-5 w-40" />
                <div className="flex items-center gap-1">
                  <ShimmerBar className="h-5 w-12" />
                  <ShimmerBar className="h-5 w-14" />
                </div>
              </div>
              <ShimmerBar className="h-4 w-10 shrink-0" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
