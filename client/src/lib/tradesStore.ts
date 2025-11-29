import { useState, useCallback } from "react";
import type { Trade } from "./types";

// todo: remove mock functionality - this will be replaced with real API calls
const initialMockTrades: Trade[] = [
  {
    id: "1",
    date: "2025-11-28",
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
    date: "2025-11-28",
    market: "ETH",
    session: "LONDON",
    status: "Loss",
    pnl: -80.0,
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
    date: "2025-11-26",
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
    date: "2025-11-25",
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
    date: "2025-11-24",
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
  {
    id: "6",
    date: "2025-11-20",
    market: "ETH",
    session: "NY",
    status: "Win",
    pnl: 150.0,
    rr: 2.5,
    rrx: 2.2,
    direction: "Long",
    tf: "15m",
    comments: "Trend continuation",
    chartHTF: "https://tradingview.com/chart7",
    chartLTF: "https://tradingview.com/chart8",
  },
  {
    id: "7",
    date: "2025-11-15",
    market: "BTC",
    session: "LONDON",
    status: "Win",
    pnl: 420.0,
    rr: 5.0,
    rrx: 4.5,
    direction: "Long",
    tf: "4H",
    comments: "Major breakout trade",
    chartHTF: "https://tradingview.com/chart9",
    chartLTF: "https://tradingview.com/chart10",
  },
  {
    id: "8",
    date: "2025-11-10",
    market: "SOL",
    session: "ASIA",
    status: "Loss",
    pnl: -120.0,
    rr: 1.5,
    rrx: 1.0,
    direction: "Short",
    tf: "1H",
    comments: "Bad entry timing",
    chartHTF: "",
    chartLTF: "",
  },
];

let globalTrades = [...initialMockTrades];

export function useTrades() {
  const [trades, setTrades] = useState<Trade[]>(globalTrades);

  const addTrade = useCallback((tradeData: Omit<Trade, "id">) => {
    const newTrade: Trade = {
      ...tradeData,
      id: Date.now().toString(),
    };
    globalTrades = [newTrade, ...globalTrades];
    setTrades([...globalTrades]);
    return newTrade;
  }, []);

  const updateTrade = useCallback((updatedTrade: Trade) => {
    globalTrades = globalTrades.map((t) =>
      t.id === updatedTrade.id ? updatedTrade : t
    );
    setTrades([...globalTrades]);
  }, []);

  const deleteTrade = useCallback((id: string) => {
    globalTrades = globalTrades.filter((t) => t.id !== id);
    setTrades([...globalTrades]);
  }, []);

  return {
    trades,
    addTrade,
    updateTrade,
    deleteTrade,
  };
}
