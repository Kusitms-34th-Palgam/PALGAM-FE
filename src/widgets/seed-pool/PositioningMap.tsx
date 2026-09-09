import CopyIcon from '@/assets/icons/CopyM.svg?react';
import TrashFullIcon from '@/assets/icons/TrashFullM.svg?react';
import { SolidButton } from '@/components/SolidButton';
import {
  SEED_POOL_PROPERTY_ORDER,
  SEED_POOL_PROPERTY_STYLE,
} from '@/constants/seedPoolPropertyStyle';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { cn } from '@/utils/cn';

type PositioningMapProps = {
  title: string;
  date: string;
  signal: number;
  /**
   * 성격별 신호 항목 목록 — 각 배열의 길이만큼 해당 성격 색상의 점을 그린다.
   * 백엔드 응답 구조를 아직 확인하지 못해 임시로 가정한 형태이므로, 실제 API 스펙 확정 후 수정 필요.
   */
  signalsByProperty: Record<SeedPoolProperty, string[]>;
  onDetailClick?: () => void;
  onCopyClick?: () => void;
  onDeleteClick?: () => void;
  className?: string;
};

export function PositioningMap({
  title,
  date,
  signal,
  signalsByProperty,
  onDetailClick,
  onCopyClick,
  onDeleteClick,
  className,
}: PositioningMapProps) {
  return (
    <div
      className={cn(
        'bg-background-normal flex items-start gap-4 rounded-tl rounded-tr px-4 py-3',
        className
      )}
    >
      <div className="bg-background-tetiary size-[73px] shrink-0 rounded" />
      <div className="flex h-[73px] w-[275px] shrink-0 flex-col items-start gap-2">
        <div className="flex w-full items-start justify-between">
          <div className="flex flex-col items-start gap-1">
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
            onClick={onDetailClick}
          >
            자세히
          </SolidButton>
        </div>
        <div className="flex w-full items-center justify-between">
          <div className="flex h-2 items-center gap-0.5">
            {SEED_POOL_PROPERTY_ORDER.flatMap((property) =>
              signalsByProperty[property].map((signalItem, index) => (
                <span
                  key={`${property}-${index}-${signalItem}`}
                  className={cn(
                    'size-2 shrink-0 rounded-full',
                    SEED_POOL_PROPERTY_STYLE[property].darker
                  )}
                />
              ))
            )}
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="복사"
              onClick={onCopyClick}
              className="text-foreground-tetiary size-5 shrink-0"
            >
              <CopyIcon className="size-full" />
            </button>
            <button
              type="button"
              aria-label="삭제"
              onClick={onDeleteClick}
              className="text-foreground-tetiary size-5 shrink-0"
            >
              <TrashFullIcon className="size-full" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
