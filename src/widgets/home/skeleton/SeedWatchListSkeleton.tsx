import { ShimmerBar } from '@/widgets/home/skeleton/ShimmerBar';

const SKELETON_ROW_COUNT = 4;

export function SeedWatchListSkeleton() {
  return (
    <div className="flex w-full flex-1 flex-col">
      {Array.from({ length: SKELETON_ROW_COUNT }).map((_, index) => (
        <div key={index} className="flex w-full items-center gap-6 p-3">
          <ShimmerBar className="h-5 w-4 shrink-0" />
          <div className="flex min-w-0 flex-1 items-center gap-5">
            <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
              <ShimmerBar className="h-[19px] w-40" />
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
  );
}
