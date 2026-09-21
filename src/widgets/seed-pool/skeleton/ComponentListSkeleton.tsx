import { ShimmerBar } from '@/widgets/home/skeleton/ShimmerBar';

// 리스트 뷰는 한 페이지에 20개까지 오지만 화면에 보이는 만큼만 그린다
const SKELETON_ROW_COUNT = 8;

// ComponentList 행과 같은 높이(py-3.5 + 뱃지 h-6 + 제목 24px + 해시태그 18px)를 맞춘다
export function ComponentListSkeleton() {
  return (
    <>
      {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="border-border-secondary bg-background-normal flex w-full flex-col gap-2 border-b px-5 py-3.5"
        >
          <div className="flex h-6 w-full items-center justify-between">
            <ShimmerBar className="h-6 w-28" />
            <ShimmerBar className="h-4 w-16" />
          </div>
          <div className="flex w-full flex-col gap-1">
            <div className="flex h-6 items-center gap-2">
              <ShimmerBar className="h-4 w-64" />
              <ShimmerBar className="h-4 w-10" />
            </div>
            <div className="flex h-4.5 items-center">
              <ShimmerBar className="h-3.5 w-56" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
