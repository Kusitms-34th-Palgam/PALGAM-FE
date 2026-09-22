import { cn } from '@/utils/cn';
import { ShimmerBar } from '@/widgets/home/skeleton/ShimmerBar';

type InformationRightSidebarSkeletonProps = {
  variant?: 'trendMap' | 'list';
  className?: string;
};

// InformationCard 3종(시장성·고객 기회·LG 기회도)이 헤더(제목+점수+chevron) 모양을 공유해 헤더만 뽑아 재사용한다
function CardHeaderSkeleton() {
  return (
    <div className="flex w-full items-center justify-between">
      <ShimmerBar className="h-5 w-16" />
      <span className="flex items-center gap-2">
        <ShimmerBar className="h-5 w-10" />
        <ShimmerBar className="size-5 rounded-full" />
      </span>
    </div>
  );
}

// InformationRightSidebar 기본 화면과 동일한 컨테이너 크기를 유지해 로딩→로드 전환 시 화면이 흔들리지 않는다
export function InformationRightSidebarSkeleton({
  variant = 'trendMap',
  className,
}: InformationRightSidebarSkeletonProps) {
  const isList = variant === 'list';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'bg-background-normal border-border-secondary flex flex-col items-center gap-7 border-l px-5 py-6 drop-shadow-[0px_4px_14.15px_rgba(14,15,17,0.15)]',
        isList ? 'h-full w-full justify-between' : 'w-[501px] rounded-lg',
        className
      )}
    >
      {/* 콘텐츠가 바깥 max-h(트렌드맵)/h-full(리스트)를 넘으면 이 영역이 스크롤된다 — 실제
      InformationRightSidebar의 scrollAreaClassName과 동일한 구조(min-h-0 + overflow-y-auto)로
      맞추지 않으면 바깥 경계를 넘어 스켈레톤이 흘러나온다 */}
      <div className="-mx-5 flex min-h-0 w-full scrollbar-none flex-col gap-5 self-stretch overflow-y-auto px-5">
        <div className="flex w-full flex-col gap-4">
          <div className="flex w-full flex-col gap-2">
            <div className="flex w-full items-center justify-between">
              <ShimmerBar className="h-5 w-16 rounded-full" />
              <ShimmerBar className="size-5 rounded-full" />
            </div>
            <div className="flex w-full flex-col gap-1">
              <div className="flex w-full items-center gap-2">
                <ShimmerBar className="h-6 w-48" />
                <ShimmerBar className="size-5 shrink-0 rounded-full" />
              </div>
              <ShimmerBar className="h-4 w-56" />
            </div>
          </div>
          <div className="border-border-secondary flex w-full items-center gap-5 border-y px-3 py-4">
            <div className="flex shrink-0 flex-col gap-1.5">
              <ShimmerBar className="h-3.5 w-20" />
              <ShimmerBar className="h-7 w-14" />
            </div>
            <div className="bg-border-tetiary h-11 w-px shrink-0" />
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <ShimmerBar className="h-3.5 w-16" />
              <ShimmerBar className="h-3.5 w-full" />
              <ShimmerBar className="h-3.5 w-3/4" />
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-3">
          <div className="bg-background-secondary flex w-full flex-col gap-4 rounded-lg px-4 py-3">
            <CardHeaderSkeleton />
            <div className="flex h-28 w-full items-start gap-1.5">
              <ShimmerBar className="h-full w-[199px] shrink-0 rounded-[10px]" />
              <div className="flex h-full min-w-0 flex-1 flex-col justify-center gap-1.5">
                <ShimmerBar className="h-11 w-full rounded-lg" />
                <ShimmerBar className="h-11 w-full rounded-lg" />
              </div>
            </div>
          </div>
          <div className="bg-background-secondary flex w-full flex-col gap-4 rounded-lg px-4 py-3">
            <CardHeaderSkeleton />
            <div className="grid w-full grid-cols-2 gap-2">
              {Array.from({ length: 4 }, (_, index) => (
                <ShimmerBar key={index} className="h-10 w-full rounded" />
              ))}
            </div>
          </div>
          <div className="bg-background-secondary flex w-full flex-col gap-4 rounded-lg px-4 py-3">
            <CardHeaderSkeleton />
            <div className="flex w-full items-start gap-2">
              {Array.from({ length: 3 }, (_, index) => (
                <ShimmerBar
                  key={index}
                  className="h-11 min-w-0 flex-1 rounded"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="border-background-secondary flex w-full flex-col gap-3 border-t pt-3">
          <div className="-mx-2 flex items-center justify-between px-2 py-1.5">
            <div className="flex items-center gap-1">
              <ShimmerBar className="h-4 w-14" />
              <ShimmerBar className="h-4 w-8" />
            </div>
            <ShimmerBar className="h-4 w-12" />
          </div>
          <div className="flex w-full items-start gap-2">
            <ShimmerBar className="size-8 shrink-0 rounded-full" />
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <div className="flex items-center gap-1">
                <ShimmerBar className="h-3.5 w-14" />
                <ShimmerBar className="h-3.5 w-10" />
              </div>
              <ShimmerBar className="h-4 w-full" />
              <ShimmerBar className="h-4 w-3/4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
