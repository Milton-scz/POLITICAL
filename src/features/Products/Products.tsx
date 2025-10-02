"use client";

import { Button } from "@/components/ui/button";
import ProductsTable from "./components/ProductsTable";
import { IProductsTableProps } from "./types";
import { parseAsBoolean, useQueryStates } from "nuqs";
import ProductFormModal from "./components/ProductFormModal";
import { ADD_PRODUCT_MODAL_OPEN_QP } from "./constants";

const Products = ({
  businessId,
  getObjects,
  storeObjects,
}: IProductsTableProps) => {
  const [modalState, setModalState] = useQueryStates({
    [ADD_PRODUCT_MODAL_OPEN_QP]: parseAsBoolean,
  });

  const handleAddProduct = () => {
    setModalState({ [ADD_PRODUCT_MODAL_OPEN_QP]: true });
  };

  const handleCloseModal = () => {
    setModalState(null);
  };

  return (
    <div className="flex h-full flex-1 flex-col gap-4 py-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-1">
          <h2 className="text-2xl font-semibold tracking-tight">
            Lista de Productos
          </h2>
        </div>
        <div className="flex items-center">
          <Button onClick={handleAddProduct}>Agregar Producto</Button>
        </div>
      </div>
      <ProductsTable businessId={businessId} getObjects={getObjects} />
      <ProductFormModal
        open={!!modalState.addProductModalOpen}
        onClose={handleCloseModal}
        storeObjects={storeObjects}
        businessId={businessId}
      />
    </div>
  );
};

export default Products;
