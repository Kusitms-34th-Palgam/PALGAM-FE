import CircleCheckMIcon from '@/assets/icons/multicolor/CircleCheckM.svg?react';
import LgWatermarkIcon from '@/assets/icons/LgWatermark.svg?react';
import blueGradient from '@/assets/images/BlueGradient.svg';
import greenGradient from '@/assets/images/GreenGradient.svg';
import pinkGradient from '@/assets/images/PinkGradient.svg';
import yellowGradient from '@/assets/images/YellowGradient.svg';
import { SEED_POOL_PROPERTY_STYLE } from '@/constants/seedPoolPropertyStyle';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { cn } from '@/utils/cn';

type BlockSize = 'xs' | 's' | 'm' | 'l' | 'xl';

// 사분면 색상별 블록 배경 (src/assets/images/*Gradient.svg 원본, blob 하이라이트 포함)
const GRADIENT_SRC: Record<SeedPoolProperty, string> = {
  미래사업: pinkGradient,
  혁신사업: greenGradient,
  안정사업: yellowGradient,
  확장사업: blueGradient,
};

// px 값은 Figma(node 1124-22075) 실측 — 간격·radius 토큰이 아직 없어 arbitrary class로 정확 반영.
const SIZE_STYLE: Record<
  BlockSize,
  {
    box: string;
    hasContent: boolean;
    score: string;
    unit: string;
    item: string;
    contentGap: string;
    truncateItem: boolean;
    checkIcon: string;
  }
> = {
  xs: {
    box: 'size-[50px] rounded-xl',
    hasContent: false,
    score: '',
    unit: '',
    item: '',
    contentGap: '',
    truncateItem: false,
    checkIcon: 'h-[45px]',
  },
  s: {
    box: 'size-[108px] rounded-2xl',
    hasContent: false,
    score: '',
    unit: '',
    item: '',
    contentGap: '',
    truncateItem: false,
    checkIcon: 'h-[45px]',
  },
  m: {
    box: 'size-[166px] rounded-[20px] p-3 gap-2.5',
    hasContent: true,
    score: 'text-display-3',
    unit: 'text-title-3',
    item: 'text-title-3',
    contentGap: 'gap-1.5',
    truncateItem: true,
    checkIcon: 'h-[45px]',
  },
  l: {
    box: 'size-[282px] rounded-[28px] p-[22px] gap-2.5',
    hasContent: true,
    score: 'text-display-2',
    unit: 'text-display-6',
    item: 'text-title-2',
    contentGap: 'gap-2.5',
    truncateItem: true,
    checkIcon: 'h-[82px]',
  },
  xl: {
    box: 'size-[456px] rounded-4xl p-[30px]',
    hasContent: true,
    score: 'text-display-1',
    unit: 'text-display-5',
    item: 'text-title-1',
    contentGap: 'gap-2.5',
    truncateItem: false,
    checkIcon: 'h-[117px]',
  },
};

type BlockProps = {
  property: SeedPoolProperty;
  size?: BlockSize;
  score?: number;
  item?: string;
  product?: string;
  selected?: boolean;
  checked?: boolean;
  onClick?: () => void;
  className?: string;
};

export function Block({
  property,
  size = 'm',
  score,
  item,
  product,
  selected = false,
  checked = false,
  onClick,
  className,
}: BlockProps) {
  const sizeStyle = SIZE_STYLE[size];
  const style = SEED_POOL_PROPERTY_STYLE[property];
  const dimmed = selected || checked;

  return (
    <button
      type="button"
      aria-pressed={dimmed}
      aria-label={sizeStyle.hasContent ? undefined : (item ?? property)}
      onClick={onClick}
      className={cn(
        'group relative flex cursor-pointer flex-col items-end overflow-hidden',
        sizeStyle.box,
        !sizeStyle.hasContent && style.base,
        // Figma outside stroke — border 대신 outline(offset 0)으로 레이아웃 영향 없이 바깥에 6px
        checked && '[outline:6px_solid_var(--color-foreground-normal-reverse)]',
        className
      )}
    >
      {sizeStyle.hasContent && (
        <img
          src={GRADIENT_SRC[property]}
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
          <span
            className={cn(
              'text-title-3 relative z-10 rounded-[28px] px-[13.57px] py-1.5 whitespace-nowrap',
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
              <div className="flex items-end gap-0.5">
                <p className={cn('whitespace-nowrap', sizeStyle.score)}>
                  {score}
                </p>
                <p className={cn('whitespace-nowrap', sizeStyle.unit)}>점</p>
              </div>
              <p
                className={cn(
                  'w-full text-left',
                  sizeStyle.item,
                  sizeStyle.truncateItem && 'truncate'
                )}
              >
                {item}
              </p>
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
  );
}
