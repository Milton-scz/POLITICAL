import { IAgeRangeDistributionResponse } from "@/shared/services/affiliates/types";

export interface IFilter5Props {
  getAgeRangeDistribution: () => Promise<IAgeRangeDistributionResponse>;
}
