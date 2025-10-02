import { httpClient } from "@/shared/config/http-client";
import {
  IAgeRangeDistributionResponse,
  IGenderPercentageResponse,
  IGetMonthlyStatsResponse,
  IGetStatsArgs,
  IGetStatsResponse,
  IGetTopReferralsResponse,
  ILocationDistributionResponse,
} from "./types";

export const affiliatesService = {
  getTopReferrals: async (top: number): Promise<IGetTopReferralsResponse> => {
    const url = `/Affiliates/top-referrals?top=${top}`;
    return await httpClient.get<IGetTopReferralsResponse>(url);
  },
  getStats: async (params: IGetStatsArgs): Promise<IGetStatsResponse> => {
    const queryParams = new URLSearchParams();

    queryParams.append("start", params.start);
    queryParams.append("end", params.end);

    const url = `/Affiliates/stats?${queryParams.toString()}`;
    return await httpClient.get<IGetStatsResponse>(url);
  },
  getMonthlyStats: async (): Promise<IGetMonthlyStatsResponse> => {
    const url = `/Affiliates/monthly-stats`;
    return await httpClient.get<IGetMonthlyStatsResponse>(url);
  },
  getGenderPercentage: async (): Promise<IGenderPercentageResponse> => {
    const url = `/Affiliates/gender-percentage`;
    return await httpClient.get<IGenderPercentageResponse>(url);
  },
  getAgeRangeDistribution: async (): Promise<IAgeRangeDistributionResponse> => {
    const url = `/Affiliates/age-range-distribution`;
    return await httpClient.get<IAgeRangeDistributionResponse>(url);
  },
  getLocationDistribution: async (): Promise<ILocationDistributionResponse> => {
    const url = `/Affiliates/location-distribution`;
    return await httpClient.get<ILocationDistributionResponse>(url);
  },
};
