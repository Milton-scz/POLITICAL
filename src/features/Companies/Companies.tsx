"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ICompany } from "@/shared/services/companies/types";
import { useEffect, useState } from "react";
import { ICompaniesProps } from "./types";
import Link from "next/link";

const Companies = ({ getCompanies }: ICompaniesProps) => {
  const [companies, setCompanies] = useState<ICompany[]>([]);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const data = await getCompanies();
        setCompanies(data);
      } catch (error) {
        console.error("Error fetching companies:", error);
      }
    };
    fetchCompanies();
  }, []);

  return (
    <div className="flex h-full flex-1 flex-col gap-4 pt-4">
      <div className="flex items-center justify-between">
        <div className="flex flex-1">
          <h2 className="text-2xl font-semibold tracking-tight">Negocios</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {companies.map((company) => (
          <Link
            key={company.id}
            href={`/business/${company.id}/products`}
            className="block"
          >
            <Card className="w-full h-64 hover:scale-101 transition-transform duration-300">
              <CardContent className="flex items-center justify-center h-full">
                {company.name}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Companies;
