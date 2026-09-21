// 메가트렌드 목록 조회(GET /megatrend) 응답 항목. sortOrder 순서대로 내려온다.
export type Megatrend = {
  id: number;
  name: string;
};

export type MegatrendListResponse = {
  success: boolean;
  data: Megatrend[];
};
