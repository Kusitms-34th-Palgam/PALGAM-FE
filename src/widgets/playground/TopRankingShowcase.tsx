import { useState } from 'react';
import { TopRanking, type TopRankingItem } from '@/widgets/home/TopRanking';

const PRODUCT_ITEMS: TopRankingItem[] = [
  { id: 'dryer', label: '건조기', value: 82, maxValue: 100 },
  { id: 'styler', label: '스타일러', value: 76, maxValue: 100 },
  { id: 'dishwasher', label: '식기세척기', value: 68, maxValue: 100 },
  { id: 'fridge', label: '냉장고', value: 55, maxValue: 100 },
  { id: 'robot-vacuum', label: '로봇청소기', value: 47, maxValue: 100 },
  { id: 'plant-cultivator', label: '식물재배기', value: 39, maxValue: 100 },
  { id: 'food-waste', label: '음식물처리기', value: 31, maxValue: 100 },
  { id: 'air-purifier', label: '공기청정기', value: 24, maxValue: 100 },
];

const KEYWORD_ITEMS: TopRankingItem[] = [
  { id: 'ai', label: 'AI 가전', value: 90, maxValue: 100 },
  { id: 'energy-saving', label: '에너지 절약', value: 71, maxValue: 100 },
  { id: 'minimal', label: '미니멀 디자인', value: 63, maxValue: 100 },
  { id: 'subscription', label: '구독형 렌탈', value: 55, maxValue: 100 },
  { id: 'eco-friendly', label: '친환경 소재', value: 47, maxValue: 100 },
  { id: 'space-saving', label: '공간 절약형 디자인', value: 39, maxValue: 100 },
  { id: 'voice-control', label: '음성 제어', value: 31, maxValue: 100 },
  { id: 'health-care', label: '홈 헬스케어', value: 24, maxValue: 100 },
];

export function TopRankingShowcase() {
  const [lastClickedLabel, setLastClickedLabel] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-2">
      <TopRanking
        leftTabLabel="주요 제품"
        rightTabLabel="주요 키워드"
        leftItems={PRODUCT_ITEMS}
        rightItems={KEYWORD_ITEMS}
        onItemClick={(item) => setLastClickedLabel(item.label)}
      />
      {lastClickedLabel && (
        <p className="text-body-4 text-foreground-tetiary">
          마지막 클릭: {lastClickedLabel}
        </p>
      )}
    </div>
  );
}
