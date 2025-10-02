import {
  IGetStatsArgs,
  IGetStatsResponse,
} from "@/shared/services/affiliates/types";
import { DateRange } from "react-day-picker";

export interface IFilter3Props {
  getStats: (params: IGetStatsArgs) => Promise<IGetStatsResponse>;
  range: DateRange | undefined;
}

export interface IReferralData {
  type: string;
  value: number;
  percentage: number;
  fill: string;
}
