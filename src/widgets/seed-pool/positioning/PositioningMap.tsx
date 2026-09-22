import CopyIcon from '@/assets/icons/CopyM.svg?react';
import TrashFullIcon from '@/assets/icons/TrashFullM.svg?react';
import { SolidButton } from '@/components/SolidButton';
import {
  BUSINESS_DIVISION_ORDER,
  BUSINESS_DIVISION_STYLE,
} from '@/constants/businessDivisionStyle';
import type { BusinessDivision } from '@/types/businessDivision';
import { cn } from '@/utils/cn';

type PositioningMapProps = {
  title: string;
  date: string;
  signal: number;
  /**
   * 성격별 신호 항목 목록 — 각 배열의 길이만큼 해당 성격 색상의 점을 그린다.
   * GET /positioning-maps 목록 응답엔 사업부별 breakdown이 없어(blockCount만 내려옴) 생략될 수 있다 —
   * 없으면 점을 그리지 않는다. 백엔드에 breakdown 필드 추가를 요청해둔 상태(추가되면 항상 채워 넘길 것).
   */
  signalsByDivision?: Record<BusinessDivision, string[]>;
  selected?: boolean;
  onClick?: () => void;
  onDetailClick?: () => void;
  onCopyClick?: () => void;
  onDeleteClick?: () => void;
  className?: string;
};

export function PositioningMap({
  title,
  date,
  signal,
  signalsByDivision,
  selected = false,
  onClick,
  onDetailClick,
  onCopyClick,
  onDeleteClick,
  className,
}: PositioningMapProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-background-normal group hover:bg-background-secondary flex w-full cursor-pointer items-start gap-4 rounded-tl rounded-tr px-4 py-3 hover:rounded',
        selected && 'h-[121px] items-center',
        className
      )}
    >
      <div
        className={cn(
          'flex w-full flex-col items-start gap-2',
          !selected && 'h-[73px]'
        )}
      >
        <div className="flex w-full items-start justify-between">
          <div className="flex flex-col items-start gap-1">
            {selected && (
              <p className="text-title-6 text-background-green whitespace-nowrap">
                열람중
              </p>
            )}
            <p className="text-title-4 text-foreground-normal whitespace-nowrap">
              {title}
            </p>
            <p className="text-body-5 text-foreground-tetiary whitespace-nowrap">
              {date} · {signal}개 신호
            </p>
          </div>
          <SolidButton
            variant="secondary"
            size="S"
            leftIcon={false}
            rightIcon={false}
            className="group-hover:bg-background-tetiary"
            onClick={(event) => {
              event.stopPropagation();
              onDetailClick?.();
            }}
          >
            자세히
          </SolidButton>
        </div>
        <div className="flex w-full items-center justify-between">
          <div className="flex h-2 items-center gap-0.5">
            {signalsByDivision &&
              BUSINESS_DIVISION_ORDER.flatMap((businessDivision) =>
                signalsByDivision[businessDivision].map((signalItem, index) => (
                  <span
                    key={`${businessDivision}-${index}-${signalItem}`}
                    className={cn(
                      'size-2 shrink-0 rounded-full',
                      BUSINESS_DIVISION_STYLE[businessDivision].darker
                    )}
                  />
                ))
              )}
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="복사"
              onClick={(event) => {
                event.stopPropagation();
                onCopyClick?.();
              }}
              className="text-foreground-tetiary size-5 shrink-0 hover:cursor-pointer"
            >
              <CopyIcon className="size-full" />
            </button>
            <button
              type="button"
              aria-label="삭제"
              onClick={(event) => {
                event.stopPropagation();
                onDeleteClick?.();
              }}
              className="text-foreground-tetiary size-5 shrink-0 hover:cursor-pointer"
            >
              <TrashFullIcon className="size-full" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
