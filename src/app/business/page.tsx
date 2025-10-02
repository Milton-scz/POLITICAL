"use client";

import Companies from "@/features/Companies";
import { companiesService } from "@/shared/services/companies/companies.service";

const CompaniesPage = () => {
  const getCompanies = companiesService.getCompanies;
  return (
    <div>
      <Companies getCompanies={getCompanies} />
    </div>
  );
};

export default CompaniesPage;
