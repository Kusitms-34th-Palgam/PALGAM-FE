import { useState } from 'react';
import { ComponentList } from '@/widgets/seed-pool/ComponentList';

const HASHTAGS = ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'];

export function ComponentListShowcase() {
  const [checked, setChecked] = useState(false);

  return (
    <div className="flex w-full max-w-3xl flex-col">
      <ComponentList
        businessDivision="KITCHEN_SOLUTION"
        title="1인 가구 소형 식기세척기 반복 검색 및 구매 전환"
        score={82}
        hashtags={HASHTAGS}
        date="2026-08-27"
      />
      <ComponentList
        businessDivision="LIVING_SOLUTION"
        title="1인 가구 소형 식기세척기 반복 검색 및 구매 전환"
        score={82}
        hashtags={HASHTAGS}
        date="2026-08-27"
        select
        checked={checked}
        onCheckedChange={setChecked}
      />
    </div>
  );
}
