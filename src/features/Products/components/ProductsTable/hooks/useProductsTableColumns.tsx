import { createColumnHelper } from "@tanstack/react-table";
import { PRODUCTS_TABLE_COLUMNS } from "../constants";
import { IProduct } from "@/shared/services/objects/types";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const columnsHelper = createColumnHelper<IProduct>();

const useProductsTableColumns = () => {
  const columns = [
    columnsHelper.display({
      id: PRODUCTS_TABLE_COLUMNS.NAME,
      header: "Nombre",
      cell: ({ row }) => row.original?.nombre ?? "Sin nombre",
    }),
    columnsHelper.display({
      id: PRODUCTS_TABLE_COLUMNS.PRICE,
      header: "Precio",
      cell: ({ row }) => {
        return `${row.original?.precio?.original ?? "Sin precio"} ${
          row.original?.precio?.moneda ?? ""
        }`;
      },
    }),
    columnsHelper.display({
      id: PRODUCTS_TABLE_COLUMNS.CATEGORIES,
      header: "Categorías",
      cell: ({ row }) => {
        const categories = row.original?.categoria || [];
        if (categories.length === 0) {
          return <Badge variant="outline">Sin categoría</Badge>;
        }
        return categories.map((cat, index) => (
          <Badge key={index} variant="outline" className="mr-1">
            {cat}
          </Badge>
        ));
      },
    }),
    columnsHelper.display({
      id: PRODUCTS_TABLE_COLUMNS.DESCRIPTION_SHORT,
      header: "Descripción corta",
      cell: ({ row }) =>
        row.original?.descripcion_corta
          ? row.original.descripcion_corta.length > 50
            ? row.original.descripcion_corta.slice(0, 50) + "..."
            : row.original.descripcion_corta
          : "Sin descripción",
    }),
    columnsHelper.display({
      id: PRODUCTS_TABLE_COLUMNS.DESCRIPTION_LONG,
      header: "Descripción larga",
      cell: ({ row }) =>
        row.original?.descripcion_corta
          ? row.original.descripcion_corta.length > 50
            ? row.original.descripcion_corta.slice(0, 50) + "..."
            : row.original.descripcion_corta
          : "Sin descripción",
    }),
    columnsHelper.display({
      id: PRODUCTS_TABLE_COLUMNS.IMAGE,
      header: "Imagen",
      cell: ({ row }) =>
        row.original?.imagen_del_producto ? (
          <div className="w-12 h-12 relative">
            <Image
              src={row.original.imagen_del_producto}
              alt={row.original.nombre ?? `Imagen de ${row.original.nombre}`}
              fill
              className="object-cover rounded"
            />
          </div>
        ) : (
          "Sin imagen"
        ),
    }),
  ];

  return columns;
};

export default useProductsTableColumns;
