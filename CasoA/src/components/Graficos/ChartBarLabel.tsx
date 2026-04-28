import {TrendingUp} from "lucide-react";

import { Bar, BarChart, CartesianGrid, LabelList, XAxis} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

// data de ventas
const data = localStorage.getItem("gastos");
const gastos = data ? JSON.parse(data) : [];
const gastosFiltrados = gastos.map((gasto:any) => ({
    mes: gasto.mes,
    monto: gasto.monto,

}))

const resumen = gastos.reduce((acc: any, gasto: any) => {
  if (!acc[gasto.mes]) {
    acc[gasto.mes] = 0;
  }

  acc[gasto.mes] += gasto.monto;

  return acc;
}, {});

const chartData = Object.entries(resumen).map(([month, total]) => ({
  month,
  desktop: total,
}));



const chartConfig: ChartConfig = {
    desktop: {
        label: "Gastos",
        color: "var(--color-desktop)",
    },
}    satisfies ChartConfig



export function ChartBarLabel() {
    return (
        <Card className="mt-10">
      <CardHeader>
        <CardTitle>Grafico de Gastos Mensuales</CardTitle>
        <CardDescription>Enero - Mayo 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] mt-0">
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 20,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="desktop" fill="#172554" radius={8}>
              <LabelList
                position="top"
                offset={12}
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium">
          La media de GASTO ha esta en aumento <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Mostrando Los primeros 5 meses.
        </div>
      </CardFooter>
    </Card>
    );
}
    