import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { IGetStatsResponse } from "@/shared/services/affiliates/types";
import { useEffect, useState } from "react";
import { Pie, PieChart } from "recharts";
import { IFilter3Props, IReferralData } from "./types";
import { formatDate } from "@/shared/utils/date";

const chartConfig = {
  value: {
    label: "Valor",
  },
  invitado: {
    label: "Invitado",
    color: "var(--chart-1)",
  },
  base: {
    label: "Base",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    const percentage = data.payload.percentage;

    const modifiedPayload = [
      {
        ...data,
        value: `\u00A0${data.value} | ${percentage}%`,
      },
    ];

    return (
      <ChartTooltipContent
        active={active}
        payload={modifiedPayload}
        label={label}
        hideLabel
      />
    );
  }
  return null;
};

const Filter3 = ({ getStats, range }: IFilter3Props) => {
  const [stats, setStats] = useState<IGetStatsResponse>();
  const [referralData, setReferralData] = useState<IReferralData[]>([]);

  const fromDate = formatDate(range?.from);
  const toDate = formatDate(range?.to);
  const year = range?.to?.getFullYear() ?? range?.from?.getFullYear() ?? "";

  useEffect(() => {
    const fetchGetStats = async () => {
      try {
        const params = {
          start: range?.from ? range.from.toISOString().split("T")[0] : "",
          end: range?.to ? range.to.toISOString().split("T")[0] : "",
        };
        const data = await getStats(params);
        setStats(data);
        const dataArray = [
          {
            type: "invitado",
            value: data.cantidadReferidosInvitados,
            percentage: data.porcentajeReferidosInvitados,
            fill: "var(--color-invitado)",
          },
          {
            type: "base",
            value: data.cantidadReferidosBase,
            percentage: data.porcentajeReferidosBase,
            fill: "var(--color-base)",
          },
        ];

        const hasData = dataArray.some((item) => item.value > 0);
        setReferralData(hasData ? dataArray : []);
      } catch (error) {
        console.error("Error fetching get stats: ", error);
      }
    };
    fetchGetStats();
  }, [range]);

  return (
    <Card className="rounded-2xl shadow">
      <CardHeader>
        <CardTitle className="text-lg font-medium">
          Distribución de Referidos ({fromDate} – {toDate} {year})
        </CardTitle>
      </CardHeader>
      <CardContent>
        {referralData.length > 0 ? (
          <ChartContainer
            config={chartConfig}
            className="[&_.recharts-pie-label-text]:fill-foreground mx-auto aspect-square h-[300px] sm:h-[400px] md:h-[600px] w-full"
          >
            <PieChart>
              <ChartTooltip content={<CustomTooltip />} />
              <Pie data={referralData} dataKey="value" label nameKey="type" />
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

export default Filter3;
