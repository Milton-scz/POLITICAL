import { httpClient } from "@/shared/config/http-client";
import { IGetObjectsResponse, IStoreObjectsArgs } from "./types";

export const objectsService = {
  getObjects: async (businessId: number): Promise<IGetObjectsResponse> => {
    const url = `/Objects/empresa/${businessId}`;
    return await httpClient.get<IGetObjectsResponse>(url);
  },
  storeObjects: async (data: IStoreObjectsArgs): Promise<any> => {
    const url = `/Objects`;
    return await httpClient.post<any>(url, data);
  },
};
