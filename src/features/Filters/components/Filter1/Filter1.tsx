import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { IAffiliate } from "@/shared/services/affiliates/types";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { IFilter1Props } from "./types";

const chartConfig = {
  count: {
    label: "Cantidad",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const Filter1 = ({ getMonthlyStats }: IFilter1Props) => {
  const [monthlyStats, setMonthlyStats] = useState<IAffiliate[]>([]);

  useEffect(() => {
    const fetchGetMonthlyStats = async () => {
      try {
        const data = await getMonthlyStats();
        setMonthlyStats(data.affiliates);
      } catch (error) {
        console.error("Error fetching get monthly stats: ", error);
      }
    };
    fetchGetMonthlyStats();
  }, []);

  return (
    <Card className="rounded-2xl shadow">
      <CardHeader>
        <CardTitle className="text-lg font-medium">
          Resumen Mensual de Afiliados
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="h-[300px] sm:h-[400px] md:h-[600px] w-full"
        >
          <BarChart accessibilityLayer data={monthlyStats}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis tickLine={false} tickMargin={10} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="count" fill="var(--color-count)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default Filter1;
