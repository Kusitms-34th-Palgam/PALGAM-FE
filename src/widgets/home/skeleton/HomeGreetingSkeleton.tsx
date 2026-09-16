import { ShimmerBar } from '@/widgets/home/skeleton/ShimmerBar';
import { cn } from '@/utils/cn';

type HomeGreetingSkeletonProps = {
  lastVisitDate: string;
  className?: string;
};

export function HomeGreetingSkeleton({
  lastVisitDate,
  className,
}: HomeGreetingSkeletonProps) {
  return (
    <div className={cn('flex w-full items-end justify-between', className)}>
      <div className="flex flex-col items-start gap-2">
        <ShimmerBar className="h-4 w-72" />
        <ShimmerBar className="h-8 w-48" />
      </div>
      <p className="text-title-4 text-background-tetiary-darker whitespace-nowrap">
        마지막 방문: {lastVisitDate}
      </p>
    </div>
  );
}
