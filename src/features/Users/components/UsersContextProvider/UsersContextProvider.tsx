"use client";

import { createContext, useContext } from "react";
import { UsersContextProviderProps, UsersContextValues } from "./types";

export const UsersContext = createContext<UsersContextValues | null>(null);

export const useUsersContext = () => {
  const context = useContext(UsersContext);
  if (!context) {
    throw new Error(
      "useUsersContext must be used within a UsersContextProvider"
    );
  }
  return context;
};

export const UsersContextProvider = ({
  children,
  ...values
}: UsersContextProviderProps) => {
  return (
    <UsersContext.Provider value={values}>{children}</UsersContext.Provider>
  );
};

export default UsersContextProvider;
