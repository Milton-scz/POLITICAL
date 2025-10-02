import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ITopProductsChartProps } from "./types"

const TopProductsChart = ({getTopProducts}: ITopProductsChartProps) => {
  return (
    <Card className="rounded-2xl shadow">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Top Productos</CardTitle>
      </CardHeader>
      <CardContent>
        {/* <ChartContainer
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
        </ChartContainer> */}
      </CardContent>
    </Card>
  )
}

export default TopProductsChart