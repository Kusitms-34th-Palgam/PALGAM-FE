export type SeedPoolCategory = {
  id: string;
  label: string;
  children: { id: string; label: string }[];
};

// 사업부 4개 중 키친솔루션사업부만 하위 품목이 확정됨. 나머지는 추후 children만 채우면 된다.
export const SEED_POOL_CATEGORIES: SeedPoolCategory[] = [
  {
    id: 'kitchen-solution',
    label: '키친솔루션사업부',
    children: [
      { id: 'kitchen-solution-fridge', label: '냉장고' },
      { id: 'kitchen-solution-kimchi-fridge', label: '김치냉장고' },
      { id: 'kitchen-solution-water-purifier', label: '정수기' },
      { id: 'kitchen-solution-dishwasher', label: '식기세척기' },
      { id: 'kitchen-solution-microwave', label: '전자레인지' },
      { id: 'kitchen-solution-induction', label: '인덕션' },
      { id: 'kitchen-solution-convection-oven', label: '광파오븐' },
      { id: 'kitchen-solution-wine-cellar', label: '와인셀러' },
      { id: 'kitchen-solution-etc', label: '기타' },
    ],
  },
  { id: 'living-solution', label: '리빙솔루션사업부', children: [] },
  { id: 'built-in-cooking', label: '빌트인/쿠킹사업부', children: [] },
  { id: 'parts-solution', label: '부품솔루션사업부', children: [] },
];
