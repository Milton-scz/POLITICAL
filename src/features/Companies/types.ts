import { ICompany } from "@/shared/services/companies/types";

export interface ICompaniesProps {
  getCompanies: () => Promise<ICompany[]>;
}