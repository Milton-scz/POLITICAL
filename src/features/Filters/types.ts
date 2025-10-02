import {
  IAgeRangeDistributionResponse,
  IGenderPercentageResponse,
  IGetMonthlyStatsResponse,
  IGetStatsArgs,
  IGetStatsResponse,
  ILocationDistributionResponse,
} from "@/shared/services/affiliates/types";
import {
  IAnalyzeMessagesParams,
  IAnalyzeMessagesResponse,
} from "@/shared/services/agent/types";

export interface IFiltersProps {
  getStats: (params: IGetStatsArgs) => Promise<IGetStatsResponse>;
  getMonthlyStats: () => Promise<IGetMonthlyStatsResponse>;
  analyzeMessages: (
    params: IAnalyzeMessagesParams
  ) => Promise<IAnalyzeMessagesResponse>;
  getGenderPercentage: () => Promise<IGenderPercentageResponse>;
  getAgeRangeDistribution: () => Promise<IAgeRangeDistributionResponse>;
  getLocationDistribution: () => Promise<ILocationDistributionResponse>;
}

export interface IFilter2Data {
  type: string;
  value: number;
}
