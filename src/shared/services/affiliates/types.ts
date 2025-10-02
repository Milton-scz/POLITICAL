export interface IReferral {
  id: number;
  name: string;
  phone: string;
  code: string;
  referrerId?: number | null;
  totalReferrals: number;
  location?: string;
}

export type IGetTopReferralsResponse = IReferral[];

export interface IGetStatsResponse {
  cantidadReferidosInvitados: number;
  cantidadReferidosBase: number;
  porcentajeReferidosInvitados: number;
  porcentajeReferidosBase: number;
}

export interface IGetMonthlyStatsResponse {
  period: string;
  year: number;
  affiliates: IAffiliate[];
}

export interface IAffiliate {
  month: string;
  count: number;
}

export interface IGetStatsArgs {
  start: string; //2025-08-01
  end: string; //2025-08-31
}

export interface IGenderPercentageResponse {
  malePercentage: number;
  femalePercentage: number;
  otherPercentage: number;
}

export interface IAgeRangeDistribution {
  range: string;
  count: number;
}

export type IAgeRangeDistributionResponse = IAgeRangeDistribution[];

export interface ILocationDistribution {
  location: string;
  count: number;
}

export type ILocationDistributionResponse = ILocationDistribution[];
