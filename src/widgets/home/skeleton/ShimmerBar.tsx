import { cn } from '@/utils/cn';

type ShimmerBarProps = {
  className?: string;
};

export function ShimmerBar({ className }: ShimmerBarProps) {
  return (
    <div
      className={cn(
        'bg-background-secondary-darker relative overflow-hidden rounded-full',
        className
      )}
    >
      <div className="absolute inset-0 -translate-x-full animate-[skeleton-shimmer_1.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
    </div>
  );
}
