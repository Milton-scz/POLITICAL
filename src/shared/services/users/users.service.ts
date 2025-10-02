import { httpClient } from "@/shared/config/http-client";
import { IGetUsersResponse, IGetUsersArgs } from "./types";

export const usersService = {
  getUsers: async (params: IGetUsersArgs): Promise<IGetUsersResponse> => {
    const queryParams = new URLSearchParams();

    queryParams.append("lm", params.lm.toString());
    queryParams.append("pg", params.pg.toString());

    const url = `/a/v1/users${`?${queryParams.toString()}`}`;
    return await httpClient.get<IGetUsersResponse>(url);
  },
};
