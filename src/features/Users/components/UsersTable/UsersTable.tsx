"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useEffect, useState } from "react";
import { useFetchUsers } from "./hooks/useFetchUsers";
import { IUser } from "@/shared/services/users/types";
import useUsersTableColumns from "./hooks/useUsersTableColumns";
import PaginatorSection from "@/shared/components/PaginatorSection";
import { LIMIT, PAGE } from "./constants";

const UsersTable = () => {
  const [users, setUsers] = useState<IUser[]>([]);
  const { data, loading, metadata, setPage, setLimit } = useFetchUsers();

  useEffect(() => {
    if (data) setUsers(data);
  }, [data]);

  const columns = useUsersTableColumns();

  const table = useReactTable({
    data: users,
    columns: columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  Cargando...
                </TableCell>
              </TableRow>
            )}

            {!loading &&
              (users.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center"
                  >
                    No results.
                  </TableCell>
                </TableRow>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ))}
          </TableBody>
        </Table>
      </div>
      <PaginatorSection
        totalItems={metadata?.total || 0}
        page={metadata?.current_page || PAGE}
        rowsPerPage={metadata?.per_page || LIMIT}
        setPage={setPage}
        setRowsPerPage={setLimit}
        totalPages={metadata?.last_page || PAGE}
      />
    </div>
  );
};

export default UsersTable;
