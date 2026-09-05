import { cn } from '@/utils/cn';

type BadgeDotProps = {
  color?: 'red' | 'light';
  className?: string;
};

export function BadgeDot({ color = 'red', className }: BadgeDotProps) {
  return (
    <span
      className={cn(
        'inline-block size-1.5 rounded-full',
        color === 'light' ? 'bg-background-normal' : 'bg-foreground-primary',
        className
      )}
    />
  );
}
