export type ChannelCategoryHeatmapResponse = {
  success: boolean;
  data: {
    rows: {
      megaTrend: string;
      cells: { channel: string; count: number }[];
      rowTotal: number;
    }[];
    columnTotals: { channel: string; total: number }[];
  };
};
