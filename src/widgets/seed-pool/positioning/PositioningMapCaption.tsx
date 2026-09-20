import { cn } from '@/utils/cn';

type PositioningMapCaptionProps = {
  position: 'top' | 'bottom';
};

// 팬/줌 transform 바깥(뷰포트 기준)에 두어 드래그·줌의 영향을 받지 않게 하고, z-10으로 블록 위에 띄운다.
export function PositioningMapCaption({
  position,
}: PositioningMapCaptionProps) {
  return (
    <div
      className={cn(
        'bg-foreground-normal-reverse pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 rounded-lg px-4 py-2',
        position === 'top' ? 'top-4' : 'bottom-4'
      )}
    >
      <p className="text-body-4 text-foreground-secondary-lighter whitespace-nowrap">
        위치는 선택한 신호들 간의 상대적 비교 결과입니다 | 색상은 공식 LG 연관성
        분류를 따름
      </p>
    </div>
  );
}
