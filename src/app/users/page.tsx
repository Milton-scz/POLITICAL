"use client";

import Users from "@/features/Users";
import useGetUsersContextServices from "./hooks/useGetUsersContextServices";
import UsersContextProvider from "@/features/Users/components/UsersContextProvider";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const UsersPage = () => {
  const services = useGetUsersContextServices();

  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Usuarios</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <UsersContextProvider services={services}>
        <Users />
      </UsersContextProvider>
    </div>
  );
};

export default UsersPage;
