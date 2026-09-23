import {
  HeatmapItem,
  HEATMAP_CELL_HEIGHT,
  HEATMAP_CELL_WIDTH,
} from '@/components/HeatmapItem';
import { cn } from '@/utils/cn';
import { CategoryHeatmapSkeleton } from '@/widgets/home/skeleton/CategoryHeatmapSkeleton';

// 채널 헤더·좌측 라벨 스페이서·합계 라벨이 공유하는 헤더 행 높이
const HEADER_ROW_HEIGHT = 'h-12';

export type HeatmapCell = {
  level: 1 | 2 | 3 | 4 | 5;
  number: number;
};

export type CategoryHeatmapData = {
  channels: [string, string, string, string, string, string];
  categories: [string, string, string, string, string];
  cells: [
    [
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
    ],
    [
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
    ],
    [
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
    ],
    [
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
    ],
    [
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
      HeatmapCell,
    ],
  ];
};

export type CategoryHeatmapProps = { className?: string } & (
  { isLoading: true } | ({ isLoading?: false } & CategoryHeatmapData)
);

function sumRow(row: HeatmapCell[]) {
  return row.reduce((sum, cell) => sum + cell.number, 0);
}

function sumColumn(cells: HeatmapCell[][], columnIndex: number) {
  return cells.reduce((sum, row) => sum + row[columnIndex].number, 0);
}

export function CategoryHeatmap(props: CategoryHeatmapProps) {
  if (props.isLoading) {
    return <CategoryHeatmapSkeleton className={props.className} />;
  }

  const { channels, categories, cells, className } = props;
  const columnSums = channels.map((_, columnIndex) =>
    sumColumn(cells, columnIndex)
  );

  return (
    <div
      className={cn(
        'bg-background-normal flex h-[424px] w-[730px] flex-col items-center gap-6 rounded-[14px] px-6 py-5',
        className
      )}
    >
      <div className="flex w-full flex-col items-start gap-0.5">
        <p className="text-title-2 text-foreground-normal">
          카테고리 채널 히트맵
        </p>
        <p className="text-body-3 text-foreground-tetiary">
          어떤 채널에서 어떤 카테고리 신호가 몰리는지 기준으로 산정
        </p>
      </div>

      <div className="flex w-full items-end justify-center gap-5">
        <div className="flex flex-col items-start gap-3">
          <div className={HEADER_ROW_HEIGHT} />
          <div className="flex flex-col gap-1">
            {categories.map((category, index) => (
              <div
                key={`${category}-${index}`}
                className={cn('flex w-28 items-center', HEATMAP_CELL_HEIGHT)}
              >
                <p
                  title={category}
                  className="text-title-4 text-foreground-secondary truncate"
                >
                  {category}
                </p>
              </div>
            ))}
          </div>
          <p className="text-body-3 text-foreground-tetiary">합계</p>
        </div>

        <div className="flex items-start gap-5">
          <div className="flex flex-col items-start gap-3">
            <div
              className={cn(
                'flex w-full items-center gap-1',
                HEADER_ROW_HEIGHT
              )}
            >
              {channels.map((channel, index) => (
                <p
                  key={`${channel}-${index}`}
                  className={cn(
                    'text-title-3 text-foreground-secondary text-center break-keep',
                    HEATMAP_CELL_WIDTH
                  )}
                >
                  {channel}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-6 gap-1">
              {cells.map((row, rowIndex) =>
                row.map((cell, columnIndex) => (
                  <HeatmapItem
                    key={`${rowIndex}-${columnIndex}`}
                    level={cell.level}
                    number={cell.number}
                  />
                ))
              )}
            </div>

            <div className="flex w-full items-center gap-1">
              {columnSums.map((sum, index) => (
                <p
                  key={index}
                  className={cn(
                    'text-title-4 text-foreground-secondary text-center',
                    HEATMAP_CELL_WIDTH
                  )}
                >
                  {sum}
                </p>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-3">
            <p
              className={cn(
                'text-body-3 text-foreground-tetiary flex items-center',
                HEADER_ROW_HEIGHT
              )}
            >
              합계
            </p>
            <div className="flex flex-col gap-1">
              {cells.map((row, rowIndex) => (
                <p
                  key={rowIndex}
                  className={cn(
                    'text-title-4 text-foreground-secondary flex items-center justify-center',
                    HEATMAP_CELL_HEIGHT,
                    HEATMAP_CELL_WIDTH
                  )}
                >
                  {sumRow(row)}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
