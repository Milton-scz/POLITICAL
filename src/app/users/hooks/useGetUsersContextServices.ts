import { UsersContextValues } from "@/features/Users/components/UsersContextProvider/types";
import { getUsersAction } from "@/shared/actions/users/users.action";
import { usersService } from "@/shared/services/users/users.service";

const useGetUsersContextServices = (): UsersContextValues["services"] => {
  // const getUsers = getUsersAction;
  const getUsers = usersService.getUsers;
  return {
    getUsers,
  };
};

export default useGetUsersContextServices;
