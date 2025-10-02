import { IGenderPercentageResponse } from "@/shared/services/affiliates/types";

export interface IFilter4Props {
  getGenderPercentage: () => Promise<IGenderPercentageResponse>;
}

export interface IGenderPercentageData {
  type: string;
  value: number;
  fill: string;
}
