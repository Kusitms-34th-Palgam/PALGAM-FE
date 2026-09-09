import { Badge } from '@/components/Badge';
import { cn } from '@/utils/cn';

type InfoBarProps = {
  badgeText: string;
  text: string;
  className?: string;
};

export function InfoBar({ badgeText, text, className }: InfoBarProps) {
  return (
    <div
      className={cn(
        'bg-background-secondary inline-flex w-fit items-center gap-2 rounded-lg py-2 pr-2.5 pl-2',
        className
      )}
    >
      <Badge size="S" tone="Strong" color="Red">
        {badgeText}
      </Badge>
      <p className="text-body-4 text-foreground-secondary whitespace-nowrap">
        {text}
      </p>
    </div>
  );
}
