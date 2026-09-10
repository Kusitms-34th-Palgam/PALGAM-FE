import type { Ref } from 'react';

// 사업부 뷰 배경 프레임 + 좌측상단 라벨 칩 (Figma node 1919-24176). blocks는 이 프레임 위에 렌더된다.
export const BUSINESS_FRAME_PAD = 30;
export const BUSINESS_FRAME_PAD_TOP = 100;

type BusinessFrameProps = {
  label: string;
  products: string[];
  count: number;
  width: number;
  height: number;
  // 칩 높이를 부모가 재어 상단 여백을 맞추기 위한 ref
  chipRef?: Ref<HTMLDivElement>;
};

function Divider() {
  return (
    <span aria-hidden="true" className="bg-border-quanternary h-2.5 w-px" />
  );
}

export function BusinessFrame({
  label,
  products,
  count,
  width,
  height,
  chipRef,
}: BusinessFrameProps) {
  return (
    <div
      className="bg-gray-050 absolute top-0 left-0 rounded-[28px]"
      style={{ width, height }}
    >
      <div
        ref={chipRef}
        // top-7.5 left-7.5 = BUSINESS_FRAME_PAD(30px). 프레임 안쪽 여백과 같이 움직여야 한다
        className="bg-background-normal absolute top-7.5 left-7.5 z-10 flex flex-wrap items-center gap-x-3 rounded-[10px] px-5 py-2.5 shadow-[2px_2px_5px_rgba(0,0,0,0.05)]"
        style={{ maxWidth: Math.max(width - BUSINESS_FRAME_PAD * 2, 160) }}
      >
        <span className="text-body-1 text-foreground-secondary whitespace-nowrap">
          {label}
        </span>
        {products.length > 0 && (
          <>
            <Divider />
            <span className="text-body-1 text-foreground-tetiary break-keep">
              {products.join(' · ')}
            </span>
          </>
        )}
        <Divider />
        <span className="text-body-1 text-foreground-tetiary whitespace-nowrap">
          {count}개
        </span>
      </div>
    </div>
  );
}
