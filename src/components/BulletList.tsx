import { cn } from '@/utils/cn';

export type BulletItem = string | { text: string; href?: string };

type BulletListProps = {
  items: BulletItem[];
  className?: string;
};

export function BulletList({ items, className }: BulletListProps) {
  return (
    <ul
      className={cn(
        'text-body-3 w-full list-disc space-y-1 pl-6 text-gray-900',
        className
      )}
    >
      {items.map((item, index) => {
        const text = typeof item === 'string' ? item : item.text;
        const href = typeof item === 'string' ? undefined : item.href;
        return (
          <li key={`${index}-${text}`}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:cursor-pointer"
              >
                {text}
              </a>
            ) : (
              text
            )}
          </li>
        );
      })}
    </ul>
  );
}
