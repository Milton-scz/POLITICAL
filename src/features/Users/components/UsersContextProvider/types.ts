import {
  IGetUsersArgs,
  IGetUsersResponse,
} from "@/shared/services/users/types";

export interface UsersContextValues {
  services: {
    getUsers: (params: IGetUsersArgs) => Promise<IGetUsersResponse>;
  };
}

export interface UsersContextProviderProps extends UsersContextValues {
  children: React.ReactNode;
}
