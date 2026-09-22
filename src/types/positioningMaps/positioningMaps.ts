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

// POST /positioning-maps
export type PositioningMapCreateRequest = {
  name?: string;
  blockIds: number[];
};

export type PositioningMapCreateResponse = {
  success: boolean;
  data: {
    id: number;
    name: string;
    blockCount: number;
    createdAt: string;
    updatedAt: string;
  };
};
