import { Calendar as CalendarIcon } from "lucide-react";
import { TradingCalendar } from "@/components/TradingCalendar";
import { useTrades } from "@/lib/tradesStore";

export default function CalendarPage() {
  const { trades } = useTrades();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-chart-4/10">
          <CalendarIcon className="h-5 w-5 text-chart-4" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight" data-testid="text-page-title">
            Trading Calendar
          </h1>
          <p className="text-sm text-muted-foreground">Visualize your trading activity</p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl">
        <TradingCalendar trades={trades} />
      </div>
    </div>
  );
}
