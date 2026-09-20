import { cn } from '@/utils/cn';
import { PositioningMapCaption } from './PositioningMapCaption';
import { PositioningMapQuadrantBackground } from './PositioningMapQuadrantBackground';

type PositioningMapEmptyViewProps = {
  className?: string;
};

// 저장 맵이 없을 때 메인 캔버스에 보여주는 빈 4분면 배경 — 배치된 블록은
// PositioningMapCanvas가 같은 배경 위에 렌더한다.
export function PositioningMapEmptyView({
  className,
}: PositioningMapEmptyViewProps) {
  return (
    <div className={cn('relative h-full w-full overflow-hidden', className)}>
      <PositioningMapQuadrantBackground />
      <PositioningMapCaption position="bottom" />
    </div>
  );
}
