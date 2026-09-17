export type RankingsParams = {
  type: 'PRODUCT' | 'KEYWORD';
};

export type RankingsResponse = {
  success: boolean;
  data: {
    items: {
      rank: number;
      name: string;
      count: number;
    }[];
  };
};
