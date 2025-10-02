import { createColumnHelper } from "@tanstack/react-table";
import { PRODUCTS_TABLE_COLUMNS } from "../constants";
import { ITag } from "@/shared/services/agent/types";

const columnsHelper = createColumnHelper<ITag>();

const useProductsTableColumns = () => {
  const columns = [
    columnsHelper.display({
      id: PRODUCTS_TABLE_COLUMNS.SESSION_ID,
      header: "Whatsapp",
      cell: ({ row }) => row.original.session_id,
    }),
    columnsHelper.display({
      id: PRODUCTS_TABLE_COLUMNS.MESSAGE,
      header: "Mensaje",
      cell: ({ row }) => row.original.message,
    }),
  ];

  return columns;
};

export default useProductsTableColumns;
