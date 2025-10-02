import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { IGenderPercentageResponse } from "@/shared/services/affiliates/types";
import { useEffect, useState } from "react";
import { Pie, PieChart } from "recharts";
import { IFilter4Props, IGenderPercentageData } from "./types";

const chartConfig = {
  value: {
    label: "Valor",
  },
  masculino: {
    label: "Masculino",
    color: "var(--chart-1)",
  },
  femenino: {
    label: "Femenino",
    color: "var(--chart-4)",
  },
  otro: {
    label: "Otro",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const Filter4 = ({ getGenderPercentage }: IFilter4Props) => {
  const [genderPercentage, setGenderPercentage] = useState<IGenderPercentageResponse>();
  const [genderPercentageData, setGenderPercentageData] = useState<IGenderPercentageData[]>([]);

  useEffect(() => {
    const fetchGetGenderPercentage = async () => {
      try {
        const data = await getGenderPercentage();
        setGenderPercentage(data);
        const dataArray = [
          {
            type: "masculino",
            value: data.malePercentage,
            fill: "var(--color-masculino)",
          },
          {
            type: "femenino",
            value: data.femalePercentage,
            fill: "var(--color-femenino)",
          },
          {
            type: "otro",
            value: data.otherPercentage,
            fill: "var(--color-otro)",
          }
        ];
        const hasData = dataArray.some((item) => item.value > 0);
        setGenderPercentageData(hasData ? dataArray : []);
      } catch (error) {
        console.error("Error fetching get gender percentage: ", error);
      }
    };
    fetchGetGenderPercentage();
  }, []);

  return (
    <Card className="rounded-2xl shadow">
      <CardHeader>
        <CardTitle className="text-lg font-medium">
          Gráfico de Porcentaje de Género de Afiliados
        </CardTitle>
      </CardHeader>
      <CardContent>
        {genderPercentageData.length > 0 ? (
          <ChartContainer
            config={chartConfig}
            className="[&_.recharts-pie-label-text]:fill-foreground mx-auto aspect-square h-[300px] sm:h-[400px] md:h-[600px] w-full"
          >
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent />} />
              <Pie data={genderPercentageData} dataKey="value" label nameKey="type" />
              <ChartLegend
                content={<ChartLegendContent nameKey="type" />}
                className="-translate-y-2 flex-wrap gap-2 *:basis-1/4 *:justify-center"
              />
            </PieChart>
          </ChartContainer>
        ) : (
          <div className="flex items-center justify-center text-muted-foreground h-[300px] sm:h-[400px] md:h-[600px]">
            No hay datos para mostrar en el rango seleccionado
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Filter4;
