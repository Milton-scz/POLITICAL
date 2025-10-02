import { IBaseServicePaginatedResponse } from "@/shared/types";

export interface IUser {
  id: number;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface IGetUsersArgs {
  lm: number;
  pg: number;
}

export interface IGetUsersResponse
  extends IBaseServicePaginatedResponse<IUser[]> {}
