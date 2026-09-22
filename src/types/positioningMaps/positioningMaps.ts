import type { BusinessDivision } from '@/types/businessDivision';

// POST /positioning-maps/preview
export type PositioningMapPreviewRequest = {
  blockIds: number[];
};

export type PositioningMapCoordinateStatus =
  | 'READY'
  | 'READY_PARTIAL_BASIS'
  | 'LOW_ACTIVITY'
  | 'PARTIAL'
  | 'OUT_OF_SCOPE'
  | 'NOT_COMPARABLE'
  | 'UNAVAILABLE';

export type PositioningMapPreviewBlock = {
  blockId: number;
  title: string;
  keywords: string[];
  businessDivision: BusinessDivision;
  overallScore: number | null;
  relativeX: number | null;
  relativeY: number | null;
  coordinateStatus: PositioningMapCoordinateStatus;
  displayOrder: number;
};

export type PositioningMapPreviewResponse = {
  success: boolean;
  data: {
    blocks: PositioningMapPreviewBlock[];
    formulaVersion: string;
    placeableCount: number;
  };
};

// POST /positioning-maps, GET /positioning-maps의 목록 아이템이 같은 구조를 쓴다
export type PositioningMapSummary = {
  id: number;
  name: string;
  blockCount: number;
  createdAt: string;
  updatedAt: string;
  // divisionCounts: Record<BusinessDivision, number>;
  // ↑ PositioningMap 카드의 사업부별 점(signalsByDivision) 표시에 필요 — 백엔드에 추가 요청해둔
  // 필드. 내려오기 시작하면 주석 해제하고 PositioningMap.tsx의 signalsByDivision optional도 되돌릴 것
};

// POST /positioning-maps
export type PositioningMapCreateRequest = {
  name?: string;
  blockIds: number[];
};

export type PositioningMapCreateResponse = {
  success: boolean;
  data: PositioningMapSummary;
};

// GET /positioning-maps
export type PositioningMapListResponse = {
  success: boolean;
  data: {
    maps: PositioningMapSummary[];
  };
};
