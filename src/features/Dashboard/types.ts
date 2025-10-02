import { IGetTopReferralsResponse } from "@/shared/services/affiliates/types";
import { IGetTopProductsArgs, IGetTopProductsResponse } from "@/shared/services/agent/types";

export interface IDashboardProps {
  getTopReferrals: (top: number) => Promise<IGetTopReferralsResponse>;
  getTopProducts: (params: IGetTopProductsArgs) => Promise<IGetTopProductsResponse>;
}
