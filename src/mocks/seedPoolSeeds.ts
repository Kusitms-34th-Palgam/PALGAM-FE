import { SEED_POOL_CATEGORIES } from '@/constants/seedPoolCategories';
import type { Seed } from '@/types/seed-pool/seed';
import type { SeedPoolProperty } from '@/types/seed-pool/property';

// 목 데이터 — API 계약(plan_spec §3) 확정 전까지 사용. 시드 고정 결정적 생성.

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PROPERTIES: SeedPoolProperty[] = [
  '미래사업',
  '혁신사업',
  '안정사업',
  '확장사업',
];

// children(하위 품목)이 있는 사업부는 키친솔루션뿐 → 하위 품목 필터 데모가 되도록 대부분을 여기
// 배정하고, 나머지는 하위 품목이 없는 사업부에 고루 나눠 어느 사업부를 골라도 뷰가 비지 않게 한다.
const OTHER_CATEGORIES = SEED_POOL_CATEGORIES.filter(
  (category) => category.children.length === 0
).map((category) => category.id);

function categoryForIndex(index: number): string {
  if (index === 0 || index % 3 !== 0) return 'kitchen-solution';
  return OTHER_CATEGORIES[(index / 3 - 1) % OTHER_CATEGORIES.length];
}

const PRODUCTS = [
  '냉장고',
  '김치냉장고',
  '정수기',
  '식기세척기',
  '전자레인지',
  '인덕션',
  '광파오븐',
  '와인셀러',
  '건조기',
  '세탁기',
  '스타일러',
  '에어컨',
  '공기청정기',
  '청소기',
  '식물재배기',
];

// 하위 품목 필터가 실제로 걸리도록 product를 사업부 하위 품목에서 뽑는다 (없으면 PRODUCTS 폴백)
const CATEGORY_PRODUCTS: Record<string, string[]> = Object.fromEntries(
  SEED_POOL_CATEGORIES.map((category) => [
    category.id,
    category.children.length > 0
      ? category.children.map((child) => child.label)
      : PRODUCTS,
  ])
);

const THEMES = [
  '유아용품 살균',
  '1인 가구용 소형',
  '펫 전용',
  '저소음 프리미엄',
  '친환경 절전',
  'AI 맞춤 케어',
  '올인원 멀티',
  '초고속',
  '캠핑용 휴대형',
  '알레르기 케어',
  '시니어 친화',
  '북유럽 감성',
  '자가 세척',
  '모듈형 확장',
  '구독형 렌탈',
];

const TOTAL = 30;

// 크기가 고루 섞이도록 인덱스 구간별로 강도를 배정한다 (xl 1 · l 2 · m 4 · s 9 · xs 14)
function scoreForIndex(index: number, rng: () => number): number {
  if (index === 0) return 96;
  if (index <= 2) return 82 + Math.floor(rng() * 6);
  if (index <= 6) return 66 + Math.floor(rng() * 13);
  if (index <= 15) return 46 + Math.floor(rng() * 18);
  return 30 + Math.floor(rng() * 14);
}

const rng = mulberry32(20260908);

// 키친솔루션 seed는 품목을 순환 배정해 9개 하위 품목이 모두 최소 1개씩 나오게 한다
let kitchenSeq = 0;

export const SEED_POOL_MOCK_SEEDS: Seed[] = Array.from(
  { length: TOTAL },
  (_, index) => {
    const score = scoreForIndex(index, rng);
    const category = categoryForIndex(index);
    const products = CATEGORY_PRODUCTS[category];
    const product =
      category === 'kitchen-solution'
        ? products[kitchenSeq++ % products.length]
        : products[Math.floor(rng() * products.length)];
    const theme = THEMES[Math.floor(rng() * THEMES.length)];
    return {
      id: `seed-${String(index + 1).padStart(3, '0')}`,
      name: `${theme} ${product}`,
      score,
      category,
      product,
      property: PROPERTIES[Math.floor(rng() * PROPERTIES.length)],
    };
  }
);
