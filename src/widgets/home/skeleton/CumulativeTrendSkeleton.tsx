import { ShimmerBar } from '@/widgets/home/skeleton/ShimmerBar';
import { cn } from '@/utils/cn';

const SKELETON_LABEL_COUNT = 4;

type CumulativeTrendSkeletonProps = {
  className?: string;
};

export function CumulativeTrendSkeleton({
  className,
}: CumulativeTrendSkeletonProps) {
  return (
    <div
      className={cn(
        'bg-background-normal flex h-[424px] w-[840px] flex-col gap-10 rounded-[14px] px-6 py-5',
        className
      )}
    >
      <div className="flex w-full items-start justify-between">
        <div className="flex flex-col gap-0.5">
          <ShimmerBar className="h-7 w-20" />
          <ShimmerBar className="h-5 w-64" />
        </div>
        <div className="flex items-center gap-[22px]">
          <ShimmerBar className="h-9 w-[120px] rounded-md" />
          <ShimmerBar className="h-9 w-[120px] rounded-md" />
        </div>
      </div>
      <div className="flex w-full flex-col">
        <ShimmerBar className="h-[246px] w-full rounded-lg" />
        <div className="mt-3 flex w-full justify-between">
          {Array.from({ length: SKELETON_LABEL_COUNT }).map((_, index) => (
            <ShimmerBar key={index} className="h-4 w-10" />
          ))}
        </div>
      </div>
    </div>
  );
}
