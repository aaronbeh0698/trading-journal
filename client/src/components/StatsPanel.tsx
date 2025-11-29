import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Target, Activity } from "lucide-react";

interface StatsPanelProps {
  totalTrades: number;
  winRate: number;
  totalPnL: number;
  avgRR: number;
}

export function StatsPanel({ totalTrades, winRate, totalPnL, avgRR }: StatsPanelProps) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10">
              <Activity className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Total Trades
              </p>
              <p className="text-2xl font-semibold font-mono" data-testid="text-total-trades">
                {totalTrades}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-chart-2/10">
              <Target className="h-4 w-4 text-chart-2" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Win Rate
              </p>
              <p className="text-2xl font-semibold font-mono" data-testid="text-win-rate">
                {winRate.toFixed(1)}%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-md ${
                totalPnL >= 0 ? "bg-chart-2/10" : "bg-destructive/10"
              }`}
            >
              {totalPnL >= 0 ? (
                <TrendingUp className="h-4 w-4 text-chart-2" />
              ) : (
                <TrendingDown className="h-4 w-4 text-destructive" />
              )}
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Total P/L
              </p>
              <p
                className={`text-2xl font-semibold font-mono ${
                  totalPnL >= 0 ? "text-chart-2" : "text-destructive"
                }`}
                data-testid="text-total-pnl"
              >
                {totalPnL >= 0 ? "+" : ""}
                {totalPnL.toFixed(2)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-chart-4/10">
              <TrendingUp className="h-4 w-4 text-chart-4" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Avg RR
              </p>
              <p className="text-2xl font-semibold font-mono" data-testid="text-avg-rr">
                {avgRR.toFixed(2)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
