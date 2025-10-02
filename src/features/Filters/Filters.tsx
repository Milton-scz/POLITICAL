import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import Filter1 from "./components/Filter1";
import Filter2 from "./components/Filter2";
import { Button } from "@/components/ui/button";
import { ChevronDownIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { endOfWeek, format, startOfMonth } from "date-fns";
import { es } from "date-fns/locale";
import { IFilter2Data, IFiltersProps } from "./types";
import Filter3 from "./components/Filter3";
import { formatDate } from "@/shared/utils/date";
import Filter4 from "./components/Filter4";
import Filter5 from "./components/Filter5";
import Filter6 from "./components/Filter6";
import { FileSpreadsheet } from "lucide-react";
const Filters = ({
  getStats,
  getMonthlyStats,
  analyzeMessages,
  getGenderPercentage,
  getAgeRangeDistribution,
  getLocationDistribution,
}: IFiltersProps) => {
  const [range, setRange] = useState<DateRange | undefined>({
    from: startOfMonth(new Date()),
    to: endOfWeek(new Date(), { weekStartsOn: 1 }),
  });

  const fromDate = formatDate(range?.from);
  const toDate = formatDate(range?.to);
  const year = range?.to?.getFullYear() ?? range?.from?.getFullYear() ?? "";

  const [data1, setData1] = useState<IFilter2Data[]>([]);
  const [data2, setData2] = useState<IFilter2Data[]>([]);

  useEffect(() => {
    const fetchAnalyzeMessages = async () => {
      try {
        const params = {
          start: range?.from ? range.from.toISOString().split("T")[0] : "",
          end: range?.to ? range.to.toISOString().split("T")[0] : "",
        };
        const data = await analyzeMessages(params);
        const topics = data.topics;
        const sentiments = data.sentiments;

        const topicsData: IFilter2Data[] = Object.entries(topics).map(
          ([key, value]) => {
            return { type: value.topic, value: value.topic_score };
          }
        );
        const sentimentsData: IFilter2Data[] = Object.entries(sentiments).map(
          ([key, value]) => {
            return { type: value.sentiment, value: value.sentiment_score };
          }
        );

        setData1(topicsData);
        setData2(sentimentsData);
      } catch (error) {
        console.error("Error fetching analyze messages: ", error);
      }
    };
    fetchAnalyzeMessages();
  }, [range]);

  return (
    <div className="flex h-full flex-1 flex-col gap-4 py-4">
      <div className="flex items-center justify-between">
        <div className="flex flex-1 justify-center">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                id="dates"
                className="w-56 justify-between font-normal"
              >
                {range?.from && range?.to
                  ? `${format(range.from, "yyyy-MM-dd")} - ${format(
                      range.to,
                      "yyyy-MM-dd"
                    )}`
                  : "Select date"}
                <ChevronDownIcon />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto overflow-hidden p-0"
              align="start"
            >
              <Calendar
                mode="range"
                selected={range}
                captionLayout="dropdown"
                weekStartsOn={1}
                locale={es}
                onSelect={(range) => {
                  setRange(range);
                }}
              />
            </PopoverContent>
          </Popover>
        </div>
         {/* Botón Reportes a la derecha */}
  <div className="ml-4">
  <Button
    variant="default"
    className="flex items-center gap-2"
    onClick={() => {
      // Aquí agregas la lógica para generar o descargar el reporte Excel
      console.log("Generar reporte Excel");
    }}
  >
    <FileSpreadsheet className="w-5 h-5" />
    Reportes
  </Button>
</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Filter3 getStats={getStats} range={range} />
        <Filter1 getMonthlyStats={getMonthlyStats} />
        <Filter2
          title={`Análisis de mensajes por temas (${fromDate} – ${toDate} ${year})`}
          data={data1}
        />
        <Filter2
          title={`Análisis de mensajes por sentimientos (${fromDate} – ${toDate} ${year})`}
          data={data2}
        />
        <Filter4 getGenderPercentage={getGenderPercentage} />
        <Filter5 getAgeRangeDistribution={getAgeRangeDistribution} />
        <Filter6 getLocationDistribution={getLocationDistribution} />
      </div>
    </div>
  );
};

export default Filters;
