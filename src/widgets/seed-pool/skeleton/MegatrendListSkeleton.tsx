import { ShimmerBar } from '@/widgets/home/skeleton/ShimmerBar';

// 실제 메가트렌드가 보통 8개 내려온다
const SKELETON_ROW_COUNT = 8;

export function MegatrendListSkeleton() {
  return (
    <>
      {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="flex w-full items-center gap-2 px-2 py-3"
        >
          <ShimmerBar className="size-5 shrink-0 rounded-[4px]" />
          <ShimmerBar className="h-4 flex-1" />
        </div>
      ))}
    </>
  );
}
