import { MiniBar } from '@/components/MiniBar';
import { cn } from '@/utils/cn';

const HIGH_SCORE_THRESHOLD = 80;

type ModalScoreProps = {
  trustScore: number;
  repeatabilityScore: number;
  growthScore: number;
  sourceDiversityScore: number;
  className?: string;
};

export function ModalScore({
  trustScore,
  repeatabilityScore,
  growthScore,
  sourceDiversityScore,
  className,
}: ModalScoreProps) {
  const rows = [
    { label: '반복성', score: repeatabilityScore },
    { label: '증가성', score: growthScore },
    { label: '출처 다양성', score: sourceDiversityScore },
  ];

  return (
    <div
      role="tooltip"
      aria-label="신뢰도 점수 상세"
      className={cn(
        'bg-background-normal relative flex w-[368px] flex-col gap-5 rounded-lg p-5 drop-shadow-[0px_4px_14.15px_rgba(14,15,17,0.15)]',
        className
      )}
    >
      <div
        aria-hidden
        className="bg-background-normal absolute top-1/2 left-[335px] h-[78px] w-[69px] -translate-y-1/2 [clip-path:polygon(11.03%_4.81%,88.97%_50%,11.03%_75%)]"
      />
      <div className="flex items-center gap-[7px]">
        <p className="text-body-4 text-foreground-secondary">신뢰도</p>
        <p className="text-title-5 text-foreground-primary">{trustScore}점</p>
      </div>
      <div className="flex w-full flex-col gap-2">
        {rows.map(({ label, score }) => {
          const isHigh = score >= HIGH_SCORE_THRESHOLD;

          return (
            <div key={label} className="flex w-full items-center gap-[9px]">
              <p className="text-body-4 text-foreground-tetiary w-[65px]">
                {label}
              </p>
              <MiniBar
                value={score}
                color={isHigh ? 'Red' : 'Dark'}
                className="w-[224px]"
              />
              <p
                className={cn(
                  'text-title-6 whitespace-nowrap',
                  isHigh ? 'text-foreground-primary' : 'text-foreground-tetiary'
                )}
              >
                {score}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
