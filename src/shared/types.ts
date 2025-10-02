export interface IBaseServiceResponse<T> {
  data: T;
  status: boolean;
  message?: string;
}

export interface IBaseServicePaginatedResponse<T>
  extends IBaseServiceResponse<T> {
  links: IServiceResponseLink[];
  meta: IServiceResponseMeta;
}

export interface IServiceResponseLink {
  first: string;
  last: string;
  next: string | null;
  prev: string | null;
}

export interface IServiceResponseMeta {
  current_page: number;
  from: number;
  last_page: number;
  links: IServiceResponseMetaLink[];
  path: string;
  per_page: number;
  to: number;
  total: number;
}

export interface IServiceResponseMetaLink {
  url: string | null;
  label: string | null;
  page: number | null;
  active: boolean;
}
