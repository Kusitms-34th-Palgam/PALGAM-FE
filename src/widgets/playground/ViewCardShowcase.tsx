import { SEED_POOL_PROPERTY_ORDER } from '@/constants/seedPoolPropertyStyle';
import { ViewCard } from '@/widgets/seed-pool/ViewCard';

const HASHTAGS = ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'];

export function ViewCardShowcase() {
  return (
    <div className="flex w-full max-w-3xl flex-col">
      {SEED_POOL_PROPERTY_ORDER.map((property) => (
        <ViewCard
          key={property}
          property={property}
          title="1인 가구 소형 식기세척기 반복 검색 및 구매 전환"
          score={82}
          hashtags={HASHTAGS}
          date="2026-08-27"
        />
      ))}
    </div>
  );
}
