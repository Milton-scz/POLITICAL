import { IGetMonthlyStatsResponse } from "@/shared/services/affiliates/types";

export interface IFilter1Props {
  getMonthlyStats: () => Promise<IGetMonthlyStatsResponse>;
}
