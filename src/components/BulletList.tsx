import { cn } from '@/utils/cn';

type BulletListProps = {
  items: string[];
  className?: string;
};

export function BulletList({ items, className }: BulletListProps) {
  return (
    <ul
      className={cn(
        'text-body-3 text-foreground-normal w-full list-disc space-y-1 pl-6',
        className
      )}
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
