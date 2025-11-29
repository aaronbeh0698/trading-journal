import { TradingCalendar } from "../TradingCalendar";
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
];

export default function TradingCalendarExample() {
  const handleDayClick = (date: string) => {
    console.log("Day clicked:", date);
  };

  return <TradingCalendar trades={mockTrades} onDayClick={handleDayClick} />;
}
