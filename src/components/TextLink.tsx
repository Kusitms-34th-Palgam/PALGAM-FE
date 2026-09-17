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
      // link가 실제 라우팅 전 placeholder('#')일 때 클릭 시 스크롤이 상단으로 튀는 것을 막는다
      onClick={(e) => {
        if (link === '#') e.preventDefault();
      }}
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
