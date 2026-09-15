// businessDivision 영문 코드는 LIVING만 백엔드에서 확인됨 — 나머지 사업부 코드 확정되면 채운다.
// (seedRelationType.ts의 RELATION_TYPE_TO_PROPERTY와 같은 제약)
export const BUSINESS_DIVISION_TO_CATEGORY: Partial<Record<string, string>> = {
  LIVING: 'living-solution',
};
