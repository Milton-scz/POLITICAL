import { httpClient } from "@/shared/config/http-client";
import { IGetCompaniesResponse } from "./types";

export const companiesService = {
  getCompanies: async (): Promise<IGetCompaniesResponse> => {

    const url = `/Business/empresas`;
    return await httpClient.get<IGetCompaniesResponse>(url);
  },
};

