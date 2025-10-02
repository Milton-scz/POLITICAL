import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { IReferral } from "@/shared/services/affiliates/types";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ITopReferralsChartProps } from "./types";
import { DASHBOARD_TOP_REFERRALS_COUNT } from "./constants";

const chartConfig = {
  totalReferrals: {
    label: "Cantidad de Referidos",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const TopReferralsChart = ({getTopReferrals}: ITopReferralsChartProps) => {
  const [referrals, setReferrals] = useState<IReferral[]>([]);

  useEffect(() => {
    const fetchReferrals = async () => {
      try {
        const data = await getTopReferrals(DASHBOARD_TOP_REFERRALS_COUNT);
        setReferrals(data);
      } catch (error) {
        console.error("Error fetching top referrals:", error);
      }
    };
    fetchReferrals();
  }, []);

  return (
    <Card className="rounded-2xl shadow">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Top 10 Referidos</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="h-[300px] sm:h-[400px] md:h-[600px] w-full"
        >
          <BarChart accessibilityLayer data={referrals}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="phone"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis tickLine={false} tickMargin={10} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="totalReferrals"
              fill="var(--color-totalReferrals)"
              radius={4}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default TopReferralsChart;
