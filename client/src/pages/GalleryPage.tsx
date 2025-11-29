import { useState } from "react";
import { Image } from "lucide-react";
import { GalleryView } from "@/components/GalleryView";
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
    comments: "Clean breakout from consolidation zone with volume confirmation",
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
    comments: "Stopped out on unexpected news spike",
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
    comments: "Perfect entry at key support level",
    chartHTF: "https://tradingview.com/chart4",
    chartLTF: "",
  },
  {
    id: "4",
    date: "2024-11-25",
    market: "XRP",
    session: "NY",
    status: "Win",
    pnl: 95.0,
    rr: 2.0,
    rrx: 1.8,
    direction: "Long",
    tf: "15m",
    comments: "",
    chartHTF: "https://tradingview.com/chart5",
    chartLTF: "https://tradingview.com/chart6",
  },
  {
    id: "5",
    date: "2024-11-24",
    market: "DOGE",
    session: "ASIA",
    status: "Win",
    pnl: 150.0,
    rr: 3.5,
    rrx: 3.0,
    direction: "Long",
    tf: "1H",
    comments: "Momentum continuation trade",
    chartHTF: "https://tradingview.com/chart7",
    chartLTF: "https://tradingview.com/chart8",
  },
];

export default function GalleryPage() {
  const [trades] = useState<Trade[]>(mockTrades);

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-chart-3/10">
          <Image className="h-5 w-5 text-chart-3" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight" data-testid="text-page-title">
            Gallery
          </h1>
          <p className="text-sm text-muted-foreground">Browse your trade charts</p>
        </div>
      </div>

      <GalleryView trades={trades} />
    </div>
  );
}
