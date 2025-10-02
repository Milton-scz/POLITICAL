import { IUser } from "@/shared/services/users/types";
import { createColumnHelper } from "@tanstack/react-table";
import { USERS_TABLE_COLUMNS } from "../constants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";

const columnsHelper = createColumnHelper<IUser>();

const useUsersTableColumns = () => {
  const columns = [
    columnsHelper.display({
      id: USERS_TABLE_COLUMNS.ID,
      header: "ID",
      cell: ({ row }) => row.original.id,
    }),
    columnsHelper.display({
      id: USERS_TABLE_COLUMNS.NAME,
      header: "Nombres",
      cell: ({ row }) => row.original.name,
    }),
    columnsHelper.display({
      id: USERS_TABLE_COLUMNS.EMAIL,
      header: "Email",
      cell: ({ row }) => row.original.email,
    }),
    columnsHelper.display({
      id: USERS_TABLE_COLUMNS.CREATED_AT,
      header: "Fecha de creación",
      cell: ({ row }) => {
        const date = new Date(row.original.created_at);
        return <span>{date.toLocaleString()}</span>;
      },
    }),
    columnsHelper.display({
      id: USERS_TABLE_COLUMNS.ACTIONS,
      // header: "Acciones",
      cell: ({ row }) => {
        const user = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => navigator.clipboard.writeText(user.name)}
              >
                Copy payment ID
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>View customer</DropdownMenuItem>
              <DropdownMenuItem>View payment details</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    }),
  ];

  return columns;
};

export default useUsersTableColumns;
