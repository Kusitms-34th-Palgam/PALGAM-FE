import { CategoryHeatmap } from '@/widgets/home/CategoryHeatmap';

const channels: [string, string, string, string, string, string] = [
  '와디즈',
  '네이버',
  '유튜브',
  '인스타그램',
  '텀블벅',
  '오늘의집',
];

const categories: [string, string, string, string, string] = [
  'Care',
  'Pet',
  'Compact',
  'Energy',
  'Wellness',
];

function cell(level: 1 | 2 | 3 | 4 | 5, number: number) {
  return { level, number };
}

export function CategoryHeatmapShowcase() {
  return (
    <CategoryHeatmap
      channels={channels}
      categories={categories}
      cells={[
        [
          cell(1, 12),
          cell(2, 18),
          cell(3, 24),
          cell(4, 30),
          cell(5, 36),
          cell(5, 42),
        ],
        [
          cell(1, 10),
          cell(2, 15),
          cell(3, 20),
          cell(4, 25),
          cell(5, 30),
          cell(5, 35),
        ],
        [
          cell(1, 8),
          cell(2, 12),
          cell(3, 16),
          cell(4, 20),
          cell(5, 24),
          cell(5, 28),
        ],
        [
          cell(1, 6),
          cell(2, 9),
          cell(3, 12),
          cell(4, 15),
          cell(5, 18),
          cell(5, 21),
        ],
        [
          cell(1, 4),
          cell(2, 6),
          cell(3, 8),
          cell(4, 10),
          cell(5, 12),
          cell(5, 14),
        ],
      ]}
    />
  );
}
