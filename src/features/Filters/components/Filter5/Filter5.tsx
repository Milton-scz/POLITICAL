import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { IAgeRangeDistribution } from "@/shared/services/affiliates/types";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { IFilter5Props } from "./types";

const chartConfig = {
  count: {
    label: "Cantidad",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const Filter5 = ({ getAgeRangeDistribution }: IFilter5Props) => {
  const [ageRangeDistribution, setAgeRangeDistribution] = useState<
    IAgeRangeDistribution[]
  >([]);

  useEffect(() => {
    const fetchGetAgeRangeDistribution = async () => {
      try {
        const data = await getAgeRangeDistribution();
        setAgeRangeDistribution(data);
      } catch (error) {
        console.error("Error fetching get age range distribution: ", error);
      }
    };
    fetchGetAgeRangeDistribution();
  }, []);

  return (
    <Card className="rounded-2xl shadow">
      <CardHeader>
        <CardTitle className="text-lg font-medium">
          Distribución por Rango de Edad
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="h-[300px] sm:h-[400px] md:h-[600px] w-full"
        >
          <BarChart accessibilityLayer data={ageRangeDistribution}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="range"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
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

export default Filter5;
