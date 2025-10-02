import { ILocationDistributionResponse } from "@/shared/services/affiliates/types";

export interface IFilter6Props {
  getLocationDistribution: () => Promise<ILocationDistributionResponse>;
}
