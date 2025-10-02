"use client";

import Dashboard from "@/features/Dashboard";
import { affiliatesService } from "@/shared/services/affiliates/affiliates.service";
import { agentService } from "@/shared/services/agent/agent.service";

export default function Home() {
  const getTopReferrals = affiliatesService.getTopReferrals;
  const getTopProducts = agentService.getTopProducts;
  return (
    <div>
      <Dashboard getTopReferrals={getTopReferrals} getTopProducts={getTopProducts} />
    </div>
  );
}
