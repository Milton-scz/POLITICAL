"use client";

import { Button } from "@/components/ui/button";
import UsersTable from "./components/UsersTable";

const Users = () => {
  return (
    <div className="flex h-full flex-1 flex-col gap-4 pt-4">
      <div className="flex items-center justify-between">
        <div className="flex flex-1">
          <h2 className="text-2xl font-semibold tracking-tight">
            Lista de Usuarios
          </h2>
        </div>
        <div className="flex items-center">
          <Button>Agregar Usuario</Button>
        </div>
      </div>
      <UsersTable />
    </div>
  );
};

export default Users;
