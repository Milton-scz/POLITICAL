import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IPaginatorSectionProps } from "./types";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

const PaginatorSection = ({
  totalItems,
  rowsPerPage,
  setPage,
  setRowsPerPage,
  page,
  totalPages,
}: IPaginatorSectionProps) => {
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (limit: string) => {
    setRowsPerPage(Number.parseInt(limit));
    setPage(1); // Reset to first page when changing limit
  };

  return (
    <div className="flex flex-col space-y-4 px-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
      {/* Filas por página - Se mantiene arriba en móvil */}
      <div className="flex items-center justify-between sm:justify-start space-x-2">
        <p className="text-sm font-medium">Filas por página</p>
        <Select
          value={rowsPerPage.toString()}
          onValueChange={handleLimitChange}
        >
          <SelectTrigger className="h-8 w-[70px]">
            <SelectValue placeholder={rowsPerPage.toString()} />
          </SelectTrigger>
          <SelectContent side="top">
            {[10, 20, 30, 40, 50].map((pageSize) => (
              <SelectItem key={pageSize} value={`${pageSize}`}>
                {pageSize}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Información de resultados - Centrada en móvil */}
      <div className="flex items-center justify-center sm:order-none">
        <p className="text-xs sm:text-sm text-muted-foreground text-center">
          {totalItems > 0 ? (
            <>
              <span className="hidden sm:inline">
                {(page - 1) * rowsPerPage + 1} a{" "}
                {Math.min(page * rowsPerPage, totalItems)} de {totalItems}
              </span>
              <span className="sm:hidden">
                {(page - 1) * rowsPerPage + 1}-
                {Math.min(page * rowsPerPage, totalItems)} de {totalItems}
              </span>
            </>
          ) : (
            "Sin resultados"
          )}
        </p>
      </div>

      {/* Controles de paginación */}
      <div className="flex items-center justify-between sm:justify-end space-x-2 sm:space-x-6">
        {/* Información de página */}
        <div className="flex w-auto items-center justify-center text-xs sm:text-sm font-medium">
          Página {page} de {totalPages}
        </div>

        {/* Botones de navegación */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          {/* Primer página - Solo visible en pantallas medianas+ */}
          <Button
            variant="outline"
            className="hidden md:flex h-8 w-8 p-0 bg-transparent"
            onClick={() => handlePageChange(1)}
            disabled={page <= 1}
          >
            <span className="sr-only">Ir a la primera página</span>
            <ChevronsLeft className="h-4 w-4" />
          </Button>

          {/* Página anterior */}
          <Button
            variant="outline"
            className="h-8 w-8 p-0 bg-transparent"
            onClick={() => handlePageChange(page - 1)}
            disabled={page <= 1}
          >
            <span className="sr-only">Página anterior</span>
            <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
          </Button>

          {/* Página siguiente */}
          <Button
            variant="outline"
            className="h-8 w-8 p-0 bg-transparent"
            onClick={() => handlePageChange(page + 1)}
            disabled={page >= totalPages}
          >
            <span className="sr-only">Página siguiente</span>
            <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
          </Button>

          {/* Última página - Solo visible en pantallas medianas+ */}
          <Button
            variant="outline"
            className="hidden md:flex h-8 w-8 p-0 bg-transparent"
            onClick={() => handlePageChange(totalPages)}
            disabled={page >= totalPages}
          >
            <span className="sr-only">Ir a la última página</span>
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PaginatorSection;
