import { StatsPanel } from "../StatsPanel";

export default function StatsPanelExample() {
  return (
    <StatsPanel
      totalTrades={47}
      winRate={62.5}
      totalPnL={1250.75}
      avgRR={2.3}
    />
  );
}
