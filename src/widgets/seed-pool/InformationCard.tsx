import ChevronRightIcon from '@/assets/icons/ChevronRightM.svg?react';
import { cn } from '@/utils/cn';

type InformationCardProps = {
  title: string;
  /** 제목 오른쪽에 강조 표시할 점수 문자열 (예: "38.88점") */
  score?: string;
  className?: string;
  children: React.ReactNode;
};

export function InformationCard({
  title,
  score,
  className,
  children,
}: InformationCardProps) {
  return (
    <section
      className={cn(
        'bg-background-secondary flex w-full flex-col gap-4 rounded-lg px-4 py-3',
        className
      )}
    >
      <div className="flex w-full items-center justify-between">
        <h3 className="text-title-3 text-foreground-normal">{title}</h3>
        <div className="flex items-center gap-2">
          {score && (
            <span className="text-title-3 text-foreground-primary">
              {score}
            </span>
          )}
          <ChevronRightIcon
            aria-hidden="true"
            className="text-foreground-secondary-lighter size-5"
          />
        </div>
      </div>
      {children}
    </section>
  );
}
