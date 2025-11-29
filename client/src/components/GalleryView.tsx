import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Image as ImageIcon, ArrowUpRight, ArrowDownRight } from "lucide-react";
import type { Trade } from "@/lib/types";

interface GalleryViewProps {
  trades: Trade[];
}

export function GalleryView({ trades }: GalleryViewProps) {
  const tradesWithCharts = trades.filter((t) => t.chartHTF || t.chartLTF);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  if (tradesWithCharts.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg border bg-card">
        <div className="text-center">
          <ImageIcon className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <p className="mt-3 text-muted-foreground">
            No chart links yet. Add chart links to your trades to see them here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {tradesWithCharts.map((trade) => (
        <Card
          key={trade.id}
          className="overflow-hidden hover-elevate"
          data-testid={`card-gallery-${trade.id}`}
        >
          <div className="relative aspect-video bg-muted/50">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <ImageIcon className="mx-auto h-8 w-8 text-muted-foreground/40" />
                <p className="mt-1 text-xs text-muted-foreground">Chart Preview</p>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="font-mono text-xs">
                    {trade.market}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{formatDate(trade.date)}</span>
                </div>
                <Badge
                  variant="outline"
                  className={
                    trade.status === "Win"
                      ? "border-chart-2/30 bg-chart-2/10 text-chart-2"
                      : "border-destructive/30 bg-destructive/10 text-destructive"
                  }
                >
                  {trade.status}
                </Badge>
              </div>
            </div>
          </div>
          <CardContent className="p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {trade.direction === "Long" ? (
                  <ArrowUpRight className="h-4 w-4 text-chart-2" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 text-destructive" />
                )}
                <span
                  className={`font-mono text-sm ${
                    trade.pnl >= 0 ? "text-chart-2" : "text-destructive"
                  }`}
                >
                  {trade.pnl >= 0 ? "+" : ""}
                  {trade.pnl.toFixed(2)}
                </span>
              </div>
              <div className="flex gap-2">
                {trade.chartHTF && (
                  <a
                    href={trade.chartHTF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                    data-testid={`link-gallery-htf-${trade.id}`}
                  >
                    HTF <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                {trade.chartLTF && (
                  <a
                    href={trade.chartLTF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                    data-testid={`link-gallery-ltf-${trade.id}`}
                  >
                    LTF <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
            {trade.comments && (
              <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{trade.comments}</p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
