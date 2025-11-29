import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Table2 } from "lucide-react";
import { StatsPanel } from "@/components/StatsPanel";
import { TradesTable } from "@/components/TradesTable";
import { TradeDialog } from "@/components/TradeDialog";
import { FilterBar } from "@/components/FilterBar";
import type { Trade } from "@/lib/types";

// todo: remove mock functionality
const initialMockTrades: Trade[] = [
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
  {
    id: "4",
    date: "2024-11-25",
    market: "BTC",
    session: "NY",
    status: "Win",
    pnl: 320.0,
    rr: 4.0,
    rrx: 3.5,
    direction: "Long",
    tf: "15m",
    comments: "Strong momentum play",
    chartHTF: "https://tradingview.com/chart5",
    chartLTF: "https://tradingview.com/chart6",
  },
  {
    id: "5",
    date: "2024-11-24",
    market: "XRP",
    session: "ASIA",
    status: "Loss",
    pnl: -85.0,
    rr: 1.0,
    rrx: 0.6,
    direction: "Short",
    tf: "1H",
    comments: "Fakeout on support break",
    chartHTF: "",
    chartLTF: "",
  },
];

export default function TradingRecordsPage() {
  const [trades, setTrades] = useState<Trade[]>(initialMockTrades);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTrade, setEditingTrade] = useState<Trade | null>(null);

  const [marketFilter, setMarketFilter] = useState("All");
  const [sessionFilter, setSessionFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTrades = useMemo(() => {
    return trades.filter((trade) => {
      if (marketFilter !== "All" && trade.market !== marketFilter) return false;
      if (sessionFilter !== "All" && trade.session !== sessionFilter) return false;
      if (statusFilter !== "All" && trade.status !== statusFilter) return false;
      if (
        searchQuery &&
        !trade.comments.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !trade.market.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [trades, marketFilter, sessionFilter, statusFilter, searchQuery]);

  const stats = useMemo(() => {
    const totalTrades = trades.length;
    const wins = trades.filter((t) => t.status === "Win").length;
    const winRate = totalTrades > 0 ? (wins / totalTrades) * 100 : 0;
    const totalPnL = trades.reduce((sum, t) => sum + t.pnl, 0);
    const avgRR = totalTrades > 0 ? trades.reduce((sum, t) => sum + t.rr, 0) / totalTrades : 0;
    return { totalTrades, winRate, totalPnL, avgRR };
  }, [trades]);

  const handleAddTrade = () => {
    setEditingTrade(null);
    setDialogOpen(true);
  };

  const handleEditTrade = (trade: Trade) => {
    setEditingTrade(trade);
    setDialogOpen(true);
  };

  const handleDeleteTrade = (id: string) => {
    setTrades((prev) => prev.filter((t) => t.id !== id));
  };

  const handleSaveTrade = (tradeData: Omit<Trade, "id"> | Trade) => {
    if ("id" in tradeData) {
      setTrades((prev) => prev.map((t) => (t.id === tradeData.id ? tradeData : t)));
    } else {
      const newTrade: Trade = {
        ...tradeData,
        id: Date.now().toString(),
      };
      setTrades((prev) => [newTrade, ...prev]);
    }
  };

  const handleClearFilters = () => {
    setMarketFilter("All");
    setSessionFilter("All");
    setStatusFilter("All");
    setSearchQuery("");
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
            <Table2 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight" data-testid="text-page-title">
              交易记录
            </h1>
            <p className="text-sm text-muted-foreground">Track and analyze your trades</p>
          </div>
        </div>
        <Button onClick={handleAddTrade} className="gap-2" data-testid="button-new-trade">
          <Plus className="h-4 w-4" />
          New Trade
        </Button>
      </div>

      <StatsPanel {...stats} />

      <div className="space-y-4">
        <FilterBar
          marketFilter={marketFilter}
          sessionFilter={sessionFilter}
          statusFilter={statusFilter}
          searchQuery={searchQuery}
          onMarketChange={setMarketFilter}
          onSessionChange={setSessionFilter}
          onStatusChange={setStatusFilter}
          onSearchChange={setSearchQuery}
          onClearFilters={handleClearFilters}
        />

        <TradesTable
          trades={filteredTrades}
          onEdit={handleEditTrade}
          onDelete={handleDeleteTrade}
        />
      </div>

      <TradeDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        trade={editingTrade}
        onSave={handleSaveTrade}
      />
    </div>
  );
}
