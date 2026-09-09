import { useState } from 'react';
import { ComponentList } from '@/widgets/seed-pool/ComponentList';

const HASHTAGS = ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'];

export function ComponentListShowcase() {
  const [checked, setChecked] = useState(false);

  return (
    <div className="flex w-full max-w-3xl flex-col">
      <ComponentList
        property="미래사업"
        title="1인 가구 소형 식기세척기 반복 검색 및 구매 전환"
        score={82}
        hashtags={HASHTAGS}
        source="쿠팡"
        date="2026-08-27"
        url="https://example.com"
      />
      <ComponentList
        property="혁신사업"
        title="1인 가구 소형 식기세척기 반복 검색 및 구매 전환"
        score={82}
        hashtags={HASHTAGS}
        source="쿠팡"
        date="2026-08-27"
        url="https://example.com"
        select
        checked={checked}
        onCheckedChange={setChecked}
      />
    </div>
  );
}
