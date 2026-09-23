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
  divisionCounts: Record<BusinessDivision, number>;
  createdAt: string;
  updatedAt: string;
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

// GET /positioning-maps/{mapId} — 저장 당시 좌표를 그대로 반환한다(3C 재산출과 무관).
// 저장 시 좌표 없는 블록은 이미 거부되므로 overallScore/relativeX/relativeY가 항상 값을 가진다.
export type PositioningMapSavedBlock = {
  blockId: number;
  title: string;
  keywords: string[];
  businessDivision: BusinessDivision;
  overallScore: number;
  relativeX: number;
  relativeY: number;
  displayOrder: number;
};

export type PositioningMapDetailResponse = {
  success: boolean;
  data: {
    id: number;
    name: string;
    blocks: PositioningMapSavedBlock[];
    formulaVersion: string;
    createdAt: string;
    updatedAt: string;
  };
};

// DELETE /positioning-maps/{mapId} — 이미 없는 맵·타인 맵도 같은 404다.
export type DeletePositioningMapResponse = {
  success: boolean;
};

// PATCH /positioning-maps/{mapId} — 이름만 수정한다. 블록 구성·좌표는 바뀌지 않는다.
export type PositioningMapRenameRequest = {
  name: string;
};

export type PositioningMapRenameResponse = {
  success: boolean;
  data: {
    id: number;
    name: string;
    updatedAt: string;
  };
};
