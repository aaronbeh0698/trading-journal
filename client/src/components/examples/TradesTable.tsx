import { TradesTable } from "../TradesTable";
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
    comments: "Clean breakout from consolidation",
    chartHTF: "https://tradingview.com/chart1",
    chartLTF: "https://tradingview.com/chart2",
  },
  {
    id: "2",
    date: "2024-11-27",
    market: "ETH",
    session: "LONDON",
    status: "Loss",
    pnl: -120.0,
    rr: 1.0,
    rrx: 0.8,
    direction: "Short",
    tf: "1H",
    comments: "Stopped out on news spike",
    chartHTF: "",
    chartLTF: "https://tradingview.com/chart3",
  },
  {
    id: "3",
    date: "2024-11-26",
    market: "SOL",
    session: "ASIA",
    status: "Win",
    pnl: 180.25,
    rr: 3.0,
    rrx: 2.5,
    direction: "Long",
    tf: "4H",
    comments: "Perfect entry at support",
    chartHTF: "https://tradingview.com/chart4",
    chartLTF: "",
  },
];

export default function TradesTableExample() {
  const handleEdit = (trade: Trade) => {
    console.log("Edit trade:", trade);
  };

  const handleDelete = (id: string) => {
    console.log("Delete trade:", id);
  };

  return (
    <TradesTable trades={mockTrades} onEdit={handleEdit} onDelete={handleDelete} />
  );
}
