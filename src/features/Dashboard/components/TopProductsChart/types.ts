import { IGetTopProductsArgs, IGetTopProductsResponse } from "@/shared/services/agent/types";

export interface ITopProductsChartProps {
  getTopProducts: (params: IGetTopProductsArgs) => Promise<IGetTopProductsResponse>;
}