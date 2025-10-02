"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Products from "@/features/Products";
import { objectsService } from "@/shared/services/objects/objects.service";
import { useParams } from "next/navigation";

const ProductsPage = () => {
  const params = useParams();
  const id = params.id?.toString();
  const businessId = Number(id);

  if (!id || Number.isNaN(businessId) || businessId <= 0) {
    return <div>ID de empresa inválido</div>;
  }

  const getObjects = objectsService.getObjects;
  const storeObjects = objectsService.storeObjects;

  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/business">Negocios</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{id}</BreadcrumbPage>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Productos</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Products
        businessId={businessId}
        getObjects={getObjects}
        storeObjects={storeObjects}
      />
    </div>
  );
};

export default ProductsPage;
