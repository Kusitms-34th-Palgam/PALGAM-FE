export type ViewType = 'trendMap' | 'list';

// URL `view`에 들어갈 수 있는 값. 트렌드맵이 기본이라 값이 없으면 트렌드맵으로 본다.
export const SEED_POOL_VIEWS = ['trendMap', 'list', 'positioning'] as const;
