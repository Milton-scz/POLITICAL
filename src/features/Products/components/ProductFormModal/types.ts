import { IStoreObjectsArgs } from "@/shared/services/objects/types";

export interface IProductFormModalProps {
  open: boolean;
  onClose: () => void;
  storeObjects: (data: IStoreObjectsArgs) => Promise<any>;
  businessId: number;
}
