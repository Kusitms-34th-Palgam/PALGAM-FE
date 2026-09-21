import { cn } from '@/utils/cn';

type SpinnerProps = {
  className?: string;
};

export function Spinner({ className }: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label="로딩 중"
      className={cn(
        'border-background-secondary-darker border-t-foreground-primary size-8 animate-spin rounded-full border-4',
        className
      )}
    />
  );
}
