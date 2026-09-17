import { render, screen } from '@testing-library/react';
import {
  CategoryHeatmap,
  type CategoryHeatmapData,
} from '@/widgets/home/CategoryHeatmap';

type Props = React.ComponentProps<typeof CategoryHeatmap>;

function cell(level: 1 | 2 | 3 | 4 | 5, number: number) {
  return { level, number };
}

const channels: CategoryHeatmapData['channels'] = [
  '채널A',
  '채널B',
  '채널C',
  '채널D',
  '채널E',
  '채널F',
];
const categories: CategoryHeatmapData['categories'] = [
  '카테고리1',
  '카테고리2',
  '카테고리3',
  '카테고리4',
  '카테고리5',
];

// 셀 값 100~129, 행 합계 615~759, 열 합계 560~585로 값 범위가 서로 겹치지 않도록 설계
// (행 합계) 0행:615 1행:651 2행:687 3행:723 4행:759
// (열 합계) 0열:560 1열:565 2열:570 3열:575 4열:580 5열:585
const baseCells: CategoryHeatmapData['cells'] = [
  [
    cell(1, 100),
    cell(2, 101),
    cell(3, 102),
    cell(4, 103),
    cell(5, 104),
    cell(1, 105),
  ],
  [
    cell(2, 106),
    cell(3, 107),
    cell(4, 108),
    cell(5, 109),
    cell(1, 110),
    cell(2, 111),
  ],
  [
    cell(3, 112),
    cell(4, 113),
    cell(5, 114),
    cell(1, 115),
    cell(2, 116),
    cell(3, 117),
  ],
  [
    cell(4, 118),
    cell(5, 119),
    cell(1, 120),
    cell(2, 121),
    cell(3, 122),
    cell(4, 123),
  ],
  [
    cell(5, 124),
    cell(1, 125),
    cell(2, 126),
    cell(3, 127),
    cell(4, 128),
    cell(5, 129),
  ],
];

// baseCells에서 2행 3열을 0으로, 4행 1열을 500으로 교체
// (행 합계 변경) 2행:572(0 반영) 4행:1134(500 반영)
// (열 합계 변경) 3열:460(0 반영) 1열:940(500 반영)
const boundaryCells: CategoryHeatmapData['cells'] = [
  baseCells[0],
  baseCells[1],
  [
    cell(3, 112),
    cell(4, 113),
    cell(5, 114),
    cell(1, 0),
    cell(2, 116),
    cell(3, 117),
  ],
  baseCells[3],
  [
    cell(5, 124),
    cell(1, 500),
    cell(2, 126),
    cell(3, 127),
    cell(4, 128),
    cell(5, 129),
  ],
];

function renderHeatmap(overrides: Partial<Props> = {}) {
  return render(
    <CategoryHeatmap
      channels={channels}
      categories={categories}
      cells={baseCells}
      {...overrides}
    />
  );
}

describe('CategoryHeatmap', () => {
  it('제목, 부제, 채널, 카테고리, 합계 라벨이 모두 렌더된다', () => {
    renderHeatmap();

    expect(screen.getByText('카테고리 채널 히트맵')).toBeInTheDocument();
    expect(
      screen.getByText(
        '어떤 채널에서 어떤 카테고리 신호가 몰리는지 기준으로 산정'
      )
    ).toBeInTheDocument();

    channels.forEach((channel) => {
      expect(screen.getByText(channel)).toBeInTheDocument();
    });
    categories.forEach((category) => {
      expect(screen.getByText(category)).toBeInTheDocument();
    });

    expect(screen.getAllByText('합계')).toHaveLength(2);
  });

  it('행별 cells number 합이 우측 합계 컬럼에 정확히 표시된다', () => {
    renderHeatmap();

    [615, 651, 687, 723, 759].forEach((rowSum) => {
      expect(screen.getByText(String(rowSum))).toBeInTheDocument();
    });
  });

  it('열별 cells number 합이 하단 합계 행에 정확히 표시된다', () => {
    renderHeatmap();

    [560, 565, 570, 575, 580, 585].forEach((columnSum) => {
      expect(screen.getByText(String(columnSum))).toBeInTheDocument();
    });
  });

  it('number가 0이거나 큰 수인 셀도 행/열 합계 계산에 정상 반영된다', () => {
    renderHeatmap({ cells: boundaryCells });

    // 0 반영: 2행 합계 572, 3열 합계 460
    expect(screen.getByText('572')).toBeInTheDocument();
    expect(screen.getByText('460')).toBeInTheDocument();
    // 큰 수(500) 반영: 4행 합계 1134, 1열 합계 940
    expect(screen.getByText('1134')).toBeInTheDocument();
    expect(screen.getByText('940')).toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    renderHeatmap({ className: 'custom-class' });

    expect(document.querySelector('.custom-class')).toBeInTheDocument();
    expect(document.querySelector('.custom-class')).toHaveClass(
      'rounded-[14px]'
    );
  });
});
