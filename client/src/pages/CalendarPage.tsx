import { useState } from "react";
import { Calendar as CalendarIcon } from "lucide-react";
import { TradingCalendar } from "@/components/TradingCalendar";
import type { Trade } from "@/lib/types";

// todo: remove mock functionality
const mockTrades: Trade[] = [
  {
    id: "1",
    date: "2024-11-28",
    market: "BTC",
    session: "NY",
    status: "Win",
    pnl: 250.5,
    rr: 2.5,
    rrx: 2.0,
    direction: "Long",
    tf: "15m",
    comments: "",
    chartHTF: "",
    chartLTF: "",
  },
  {
    id: "2",
    date: "2024-11-28",
    market: "ETH",
    session: "LONDON",
    status: "Loss",
    pnl: -80.0,
    rr: 1.0,
    rrx: 0.8,
    direction: "Short",
    tf: "1H",
    comments: "",
    chartHTF: "",
    chartLTF: "",
  },
  {
    id: "3",
    date: "2024-11-25",
    market: "SOL",
    session: "ASIA",
    status: "Win",
    pnl: 180.25,
    rr: 3.0,
    rrx: 2.5,
    direction: "Long",
    tf: "4H",
    comments: "",
    chartHTF: "",
    chartLTF: "",
  },
  {
    id: "4",
    date: "2024-11-20",
    market: "BTC",
    session: "NY",
    status: "Loss",
    pnl: -150.0,
    rr: 1.5,
    rrx: 1.2,
    direction: "Short",
    tf: "15m",
    comments: "",
    chartHTF: "",
    chartLTF: "",
  },
  {
    id: "5",
    date: "2024-11-15",
    market: "ETH",
    session: "NY",
    status: "Win",
    pnl: 320.0,
    rr: 4.0,
    rrx: 3.5,
    direction: "Long",
    tf: "4H",
    comments: "",
    chartHTF: "",
    chartLTF: "",
  },
  {
    id: "6",
    date: "2024-11-10",
    market: "SOL",
    session: "ASIA",
    status: "Win",
    pnl: 95.0,
    rr: 2.0,
    rrx: 1.8,
    direction: "Long",
    tf: "15m",
    comments: "",
    chartHTF: "",
    chartLTF: "",
  },
];

export default function CalendarPage() {
  const [trades] = useState<Trade[]>(mockTrades);

  const handleDayClick = (date: string) => {
    console.log("Clicked on date:", date);
  };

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
        <TradingCalendar trades={trades} onDayClick={handleDayClick} />
      </div>
    </div>
  );
}
