export interface Trade {
  id: string;
  date: string;
  market: string;
  session: string;
  status: "Win" | "Loss";
  pnl: number;
  rr: number;
  rrx: number;
  direction: "Long" | "Short";
  tf: string;
  comments: string;
  chartHTF: string;
  chartLTF: string;
}

export interface DocumentContent {
  id: string;
  title: string;
  content: string;
  lastUpdated: string;
}

export type PageType = "reflection" | "strategy" | "indicators";
