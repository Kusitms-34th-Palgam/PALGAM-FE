import ChevronRightIcon from '@/assets/icons/ChevronRight.svg?react';
import { cn } from '@/utils/cn';

type TextLinkProps = {
  text: string;
  link: string;
  className?: string;
};

export function TextLink({ text, link, className }: TextLinkProps) {
  return (
    <a
      href={link}
      className={cn(
        'text-body-5 text-foreground-tetiary hover:text-foreground-primary inline-flex items-center gap-1',
        className
      )}
    >
      {text}
      <ChevronRightIcon aria-hidden="true" className="size-4 shrink-0" />
    </a>
  );
}
