import { httpClient } from "@/shared/config/http-client";
import {
  IAnalyzeMessagesParams,
  IAnalyzeMessagesResponse,
  IGetTagsResponse,
  IGetTopProductsArgs,
  IGetTopProductsResponse,
} from "./types";

export const agentService = {
  getTags: async (tag: string): Promise<IGetTagsResponse> => {
    const url = `/Agent/tag?tag=${tag}`;
    return await httpClient.get<IGetTagsResponse>(url);
  },
  getTopProducts: async (
    params: IGetTopProductsArgs
  ): Promise<IGetTopProductsResponse> => {
    const queryParams = new URLSearchParams();

    queryParams.append("start", params.start);
    queryParams.append("end", params.end);

    const url = `/Agent/top-products?${queryParams.toString()}`;
    return await httpClient.get<IGetTopProductsResponse>(url);
  },
  analyzeMessages: async (
    params: IAnalyzeMessagesParams
  ): Promise<IAnalyzeMessagesResponse> => {
    const queryParams = new URLSearchParams();

    queryParams.append("start", params.start);
    queryParams.append("end", params.end);

    const url = `/Agent/analyze-messages?${queryParams.toString()}`;
    return await httpClient.get<IAnalyzeMessagesResponse>(url);
  },
};
