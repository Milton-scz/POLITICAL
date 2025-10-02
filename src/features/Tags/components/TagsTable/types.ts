import { IGetTagsResponse } from "@/shared/services/agent/types";

export interface ITagsTableProps {
  getTags: (tag: string) => Promise<IGetTagsResponse>;
  search: string;
}
