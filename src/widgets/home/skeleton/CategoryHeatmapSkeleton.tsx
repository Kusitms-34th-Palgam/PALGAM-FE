import { ShimmerBar } from '@/widgets/home/skeleton/ShimmerBar';
import { cn } from '@/utils/cn';

const HEATMAP_ROWS = 5;
const HEATMAP_COLUMNS = 6;

type CategoryHeatmapSkeletonProps = {
  className?: string;
};

export function CategoryHeatmapSkeleton({
  className,
}: CategoryHeatmapSkeletonProps) {
  return (
    <div
      className={cn(
        'bg-background-normal flex h-[424px] w-[730px] flex-col items-center justify-center gap-10 rounded-[14px] px-6 py-5',
        className
      )}
    >
      <div className="flex w-full flex-col items-start gap-0.5">
        <ShimmerBar className="h-6 w-40" />
        <ShimmerBar className="h-4 w-72" />
      </div>

      <div className="grid grid-cols-6 gap-1">
        {Array.from({ length: HEATMAP_ROWS * HEATMAP_COLUMNS }).map(
          (_, index) => (
            <ShimmerBar key={index} className="h-[42px] w-18 rounded-[5px]" />
          )
        )}
      </div>
    </div>
  );
}
