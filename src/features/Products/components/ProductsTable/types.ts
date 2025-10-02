import { IGetObjectsResponse } from "@/shared/services/objects/types";

export interface IProductsTableProps {
  businessId: number;
  getObjects: (businessId: number) => Promise<IGetObjectsResponse>;
}
