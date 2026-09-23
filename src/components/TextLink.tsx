import ChevronRightIcon from '@/assets/icons/ChevronRight.svg?react';
import { cn } from '@/utils/cn';

type TextLinkProps = {
  text: string;
  link?: string;
  /** 실제 페이지 이동이 아니라 화면 내 동작(상세 패널 열기 등)이 필요할 때 — 주면 href 이동 대신 이걸 호출한다 */
  onClick?: () => void;
  className?: string;
};

export function TextLink({
  text,
  link = '#',
  onClick,
  className,
}: TextLinkProps) {
  return (
    <a
      href={link}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
          return;
        }
        // link가 실제 라우팅 전 placeholder('#')일 때 클릭 시 스크롤이 상단으로 튀는 것을 막는다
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
