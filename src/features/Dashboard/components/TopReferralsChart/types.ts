import { IGetTopReferralsResponse } from "@/shared/services/affiliates/types";

export interface ITopReferralsChartProps {
  getTopReferrals: (top: number) => Promise<IGetTopReferralsResponse>;
}