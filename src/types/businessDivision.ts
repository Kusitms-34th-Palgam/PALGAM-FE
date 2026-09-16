export type BusinessDivision =
  | 'LIVING_SOLUTION'
  | 'KITCHEN_SOLUTION'
  | 'BUILTIN_COOKING'
  | 'COMPONENT_SOLUTION';

export const BUSINESS_DIVISION_LABELS: Record<BusinessDivision, string> = {
  LIVING_SOLUTION: '리빙솔루션사업부',
  KITCHEN_SOLUTION: '키친솔루션사업부',
  BUILTIN_COOKING: '빌트인/쿠킹사업부',
  COMPONENT_SOLUTION: '부품솔루션사업부',
};

export const BUSINESS_DIVISION_BY_LABEL: Partial<
  Record<string, BusinessDivision>
> = Object.fromEntries(
  Object.entries(BUSINESS_DIVISION_LABELS).map(([value, label]) => [
    label,
    value as BusinessDivision,
  ])
);
