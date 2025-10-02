"use server";

import { IGetUsersArgs } from "@/shared/services/users/types";
import { usersService } from "@/shared/services/users/users.service";

export async function getUsersAction(params: IGetUsersArgs) {
  return await usersService.getUsers(params);
}
