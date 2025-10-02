"use client";

import Filters from "@/features/Filters";
import { affiliatesService } from "@/shared/services/affiliates/affiliates.service";
import { agentService } from "@/shared/services/agent/agent.service";

const FiltersPage = () => {
  const getStats = affiliatesService.getStats;
  const getMonthlyStats = affiliatesService.getMonthlyStats;
  const analyzeMessages = agentService.analyzeMessages;
  const getGenderPercentage = affiliatesService.getGenderPercentage;
  const getAgeRangeDistribution = affiliatesService.getAgeRangeDistribution;
  const getLocationDistribution = affiliatesService.getLocationDistribution;
  return (
    <div>
      <Filters
        getStats={getStats}
        getMonthlyStats={getMonthlyStats}
        analyzeMessages={analyzeMessages}
        getGenderPercentage={getGenderPercentage}
        getAgeRangeDistribution={getAgeRangeDistribution}
        getLocationDistribution={getLocationDistribution}
      />
    </div>
  );
};

export default FiltersPage;
