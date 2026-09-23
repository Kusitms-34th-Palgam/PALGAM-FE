import CircleCheckMIcon from '@/assets/icons/multicolor/CircleCheckM.svg?react';
import LgWatermarkIcon from '@/assets/icons/LgWatermark.svg?react';
import blueGradient from '@/assets/images/BlueGradient.svg';
import greenGradient from '@/assets/images/GreenGradient.svg';
import pinkGradient from '@/assets/images/PinkGradient.svg';
import yellowGradient from '@/assets/images/YellowGradient.svg';
import { BUSINESS_DIVISION_LABELS } from '@/types/businessDivision';
import { BUSINESS_DIVISION_STYLE } from '@/constants/businessDivisionStyle';
import type { BusinessDivision } from '@/types/businessDivision';
import type { BlockSize } from '@/types/seed-pool/seed';
import { cn } from '@/utils/cn';
import { HoverInformation } from '@/widgets/seed-pool/HoverInformation';

// 사업부 색상별 블록 배경 (src/assets/images/*Gradient.svg 원본, blob 하이라이트 포함)
const GRADIENT_SRC: Record<BusinessDivision, string> = {
  KITCHEN_SOLUTION: greenGradient,
  LIVING_SOLUTION: pinkGradient,
  BUILTIN_COOKING: yellowGradient,
  COMPONENT_SOLUTION: blueGradient,
};

type SizeStyle = {
  box: string;
  hasContent: boolean;
  checkIcon: string;
  // hasContent가 true인 사이즈(m·l·xl)에서만 채워진다
  score?: string;
  unit?: string;
  item?: string;
  contentGap?: string;
  truncateItem?: boolean;
};

// px 값은 Figma(node 1124-22075) 실측 — 간격·radius 토큰이 아직 없어 스케일 불일치 값만 arbitrary.
const SIZE_STYLE: Record<BlockSize, SizeStyle> = {
  xs: {
    box: 'size-[50px] rounded-xl',
    hasContent: false,
    checkIcon: 'h-[45px]',
  },
  s: {
    box: 'size-[108px] rounded-2xl',
    hasContent: false,
    checkIcon: 'h-[45px]',
  },
  m: {
    box: 'size-[166px] rounded-[20px] p-3 gap-2.5',
    hasContent: true,
    checkIcon: 'h-[45px]',
    score: 'text-display-3',
    unit: 'text-title-3',
    item: 'text-title-3',
    contentGap: 'gap-1.5',
    truncateItem: true,
  },
  l: {
    box: 'size-[282px] rounded-[28px] p-[22px] gap-2.5',
    hasContent: true,
    checkIcon: 'h-[82px]',
    score: 'text-display-2',
    unit: 'text-display-6',
    item: 'text-title-2',
    contentGap: 'gap-2.5',
    truncateItem: true,
  },
  xl: {
    // xl은 뱃지↔콘텐츠 간 gap 없음 (Figma)
    box: 'size-[456px] rounded-4xl p-[30px]',
    hasContent: true,
    checkIcon: 'h-[117px]',
    score: 'text-display-1',
    unit: 'text-display-5',
    item: 'text-title-1',
    contentGap: 'gap-2.5',
    truncateItem: false,
  },
};

type BlockProps = {
  businessDivision: BusinessDivision;
  size?: BlockSize;
  score?: number;
  item?: string;
  product?: string;
  /** hasContent가 false인 사이즈(xs·s)에서 hover 시 HoverInformation에 표시할 해시태그 */
  hashtags?: string[];
  /** 상세 패널에 표시 중인 블록 (§7.5) */
  selected?: boolean;
  /** 인사이트 묶기 대상으로 담긴 블록 (§8) */
  checked?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onMouseEnter?: () => void;
  className?: string;
};

export function Block({
  businessDivision,
  size = 'm',
  score,
  item,
  product,
  hashtags,
  selected,
  checked,
  onClick,
  onMouseEnter,
  className,
}: BlockProps) {
  const sizeStyle = SIZE_STYLE[size];
  const style = BUSINESS_DIVISION_STYLE[businessDivision];
  const dimmed = Boolean(selected) || Boolean(checked);

  return (
    // hover 카드(HoverInformation)가 블록 위로 튀어나와야 해서 overflow-hidden인 button과
    // 포지셔닝 기준을 분리한다 — button에 두면 카드가 잘려 보인다.
    // hover 시 이 블록을 캔버스의 다른 블록보다 위로 올리는 z-index는 이 wrapper가 아니라
    // 절대 위치 부모(motion.div, transform 때문에 별도 stacking context)에 둬야 한다.
    <div className="group/block relative isolate inline-block">
      <button
        type="button"
        aria-pressed={checked}
        aria-current={selected ? 'true' : undefined}
        aria-label={
          sizeStyle.hasContent
            ? undefined
            : (item ?? BUSINESS_DIVISION_LABELS[businessDivision])
        }
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        className={cn(
          'group relative flex cursor-pointer flex-col items-end overflow-hidden select-none',
          sizeStyle.box,
          !sizeStyle.hasContent && style.base,
          // Figma outside stroke — border 대신 outline(offset 0)으로 레이아웃 영향 없이 바깥에 6px
          checked &&
            '[outline:6px_solid_var(--color-foreground-normal-reverse)]',
          className
        )}
      >
        {sizeStyle.hasContent && (
          <img
            src={GRADIENT_SRC[businessDivision]}
            alt=""
            className="pointer-events-none absolute inset-0 size-full object-cover"
          />
        )}

        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute inset-0',
            checked
              ? 'bg-background-normal-inverse-alpha-36'
              : selected
                ? 'bg-background-normal-inverse-alpha-50'
                : 'group-hover:bg-background-normal-inverse-alpha-10'
          )}
        />

        {size === 'xl' && (
          <LgWatermarkIcon
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-[8%] left-[14%] h-[115%] w-auto opacity-10 mix-blend-multiply',
              style.text
            )}
          />
        )}

        {checked && !sizeStyle.hasContent && (
          <span
            className={cn(
              'pointer-events-none absolute inset-0 z-10 flex',
              size === 'xs'
                ? 'items-center justify-center'
                : 'items-end justify-end p-2.5'
            )}
          >
            <CircleCheckMIcon
              aria-hidden="true"
              className={cn('w-auto', sizeStyle.checkIcon, style.text)}
            />
          </span>
        )}

        {sizeStyle.hasContent && (
          <>
            {product && (
              <span
                className={cn(
                  'text-title-3 relative z-10 max-w-[calc(100%-8px)] truncate rounded-[28px] px-[13.575px] py-1.5',
                  checked
                    ? 'bg-foreground-quanternary'
                    : selected
                      ? 'bg-foreground-tetiary-lighter'
                      : 'bg-background-normal group-hover:bg-foreground-quanternary',
                  style.text
                )}
              >
                {product}
              </span>
            )}

            <div
              className={cn(
                'relative z-10 flex min-h-0 w-full flex-1 items-end',
                dimmed
                  ? 'text-foreground-tetiary-lighter'
                  : 'text-foreground-normal-reverse group-hover:text-foreground-quanternary'
              )}
            >
              <div
                className={cn(
                  'flex min-w-0 flex-1 flex-col justify-end',
                  sizeStyle.contentGap
                )}
              >
                {score != null && (
                  <div className="flex items-end gap-0.5">
                    <p className={cn('whitespace-nowrap', sizeStyle.score)}>
                      {Math.floor(score)}
                    </p>
                    <p className={cn('whitespace-nowrap', sizeStyle.unit)}>
                      점
                    </p>
                  </div>
                )}
                {item && (
                  <p
                    className={cn(
                      'w-full text-left',
                      sizeStyle.item,
                      sizeStyle.truncateItem && 'truncate'
                    )}
                  >
                    {item}
                  </p>
                )}
              </div>
              {checked && (
                <CircleCheckMIcon
                  aria-hidden="true"
                  className={cn(
                    'w-auto shrink-0 self-end',
                    sizeStyle.checkIcon,
                    style.text
                  )}
                />
              )}
            </div>
          </>
        )}
      </button>

      {!sizeStyle.hasContent && hashtags && (
        <HoverInformation
          businessDivision={businessDivision}
          score={score ?? null}
          title={item ?? ''}
          hashtags={hashtags}
          className="pointer-events-none absolute right-0 bottom-full z-20 mb-1 hidden translate-x-1/2 group-hover/block:block"
        />
      )}
    </div>
  );
}
