import { IGetTagsResponse } from "@/shared/services/agent/types";

export interface IProductsTableProps {
  getTags: (tag: string) => Promise<IGetTagsResponse>;
}
