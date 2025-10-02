export interface IObject {
  id: number;
  type: string;
  content: IContent;
}

export interface IContent {
  producto: IProduct;
}

export interface IProduct {
  nombre?: string;
  precio?: IPrice;
  categoria?: string[];
  descripcion_corta?: string;
  descripcion_larga?: string;
  imagen_del_producto?: string;
}

export interface IPrice {
  actual: number;
  moneda: string;
  original: number;
}

export type IGetObjectsResponse = IObject[];

export interface IStoreObjectsArgs {
  businessId: number;
  type: string;
  content: IContent;
}
