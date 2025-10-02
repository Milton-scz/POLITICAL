import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  IAffiliate,
  ILocationDistribution,
} from "@/shared/services/affiliates/types";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { IFilter6Props } from "./types";

const chartConfig = {
  count: {
    label: "Cantidad",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig;

const Filter6 = ({ getLocationDistribution }: IFilter6Props) => {
  const [locationDistribution, setLocationDistribution] = useState<
    ILocationDistribution[]
  >([]);

  useEffect(() => {
    const fetchGetLocationDistribution = async () => {
      try {
        const data = await getLocationDistribution();
        setLocationDistribution(data);
      } catch (error) {
        console.error("Error fetching get location distribution: ", error);
      }
    };
    fetchGetLocationDistribution();
  }, []);

  return (
    <Card className="rounded-2xl shadow">
      <CardHeader>
        <CardTitle className="text-lg font-medium">
          Distribución de Afiliados por Ubicación
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="h-[300px] sm:h-[400px] md:h-[600px] w-full"
        >
          <BarChart accessibilityLayer data={locationDistribution}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="location"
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

export default Filter6;
