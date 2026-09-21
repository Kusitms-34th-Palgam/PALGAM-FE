import { Badge } from '@/components/Badge';
import { formatScore } from '@/utils/formatNumber';

export type AxisEvaluation = {
  label: string;
  /** 0~100으로 환산한 점수. 0점이거나 null이면 "미확인" 뱃지를 붙인다 */
  score: number | null;
  reason: string | null;
};

type AxisEvaluationSectionProps = {
  axes: AxisEvaluation[];
};

export function AxisEvaluationSection({ axes }: AxisEvaluationSectionProps) {
  return (
    <section className="bg-background-secondary border-border-secondary flex w-full flex-col gap-3 rounded-lg border px-4 py-3">
      <h3 className="text-title-3 text-foreground-normal">항목별 평가 근거</h3>
      <ul className="flex w-full flex-col gap-2">
        {axes.map(({ label, score, reason }) => (
          <li
            key={label}
            className="bg-background-normal flex flex-col gap-1 rounded p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-title-3 flex items-center gap-2">
                <span className="text-foreground-secondary">{label}</span>
                <span className="text-foreground-primary">
                  {formatScore(score)}
                </span>
              </p>
              {(score === null || score === 0) && (
                <Badge size="S" tone="Light" color="Dark">
                  미확인
                </Badge>
              )}
            </div>
            {reason && (
              <p className="text-body-4 text-foreground-secondary-lighter">
                {reason}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
