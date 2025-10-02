export interface ICompany {
  id: number;
  name: string;
  phone: string;
  descripction?: string;
  categoryId?: number;
  ownerId?: number;
  category?: ICategory;
  owner?: IOwner;
}

export interface ICategory {
  id: number;
  name: string;
  description?: string;
}

export interface IOwner {
  id: number;
  name: string;
  phone: string;
}

export type IGetCompaniesResponse = ICompany[];