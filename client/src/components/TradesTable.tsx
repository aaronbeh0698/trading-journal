import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Pencil, Trash2, ExternalLink, ArrowUpRight, ArrowDownRight } from "lucide-react";
import type { Trade } from "@/lib/types";

interface TradesTableProps {
  trades: Trade[];
  onEdit: (trade: Trade) => void;
  onDelete: (id: string) => void;
}

export function TradesTable({ trades, onEdit, onDelete }: TradesTableProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[110px]">Date</TableHead>
            <TableHead className="w-[80px]">Market</TableHead>
            <TableHead className="w-[80px]">Session</TableHead>
            <TableHead className="w-[80px]">Status</TableHead>
            <TableHead className="w-[90px] text-right font-mono">P/L</TableHead>
            <TableHead className="w-[70px] text-right font-mono">RR</TableHead>
            <TableHead className="w-[70px] text-right font-mono">RRx</TableHead>
            <TableHead className="w-[90px]">Direction</TableHead>
            <TableHead className="w-[60px]">TF</TableHead>
            <TableHead className="min-w-[150px]">Comments</TableHead>
            <TableHead className="w-[80px]">Charts</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {trades.length === 0 ? (
            <TableRow>
              <TableCell colSpan={12} className="h-24 text-center text-muted-foreground">
                No trades yet. Add your first trade to get started.
              </TableCell>
            </TableRow>
          ) : (
            trades.map((trade) => (
              <TableRow
                key={trade.id}
                className="hover-elevate cursor-pointer"
                data-testid={`row-trade-${trade.id}`}
              >
                <TableCell className="font-medium">{formatDate(trade.date)}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="font-mono text-xs">
                    {trade.market}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{trade.session}</TableCell>
                <TableCell>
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
                </TableCell>
                <TableCell
                  className={`text-right font-mono ${
                    trade.pnl >= 0 ? "text-chart-2" : "text-destructive"
                  }`}
                >
                  {trade.pnl >= 0 ? "+" : ""}
                  {trade.pnl.toFixed(2)}
                </TableCell>
                <TableCell className="text-right font-mono">{trade.rr.toFixed(1)}</TableCell>
                <TableCell className="text-right font-mono">{trade.rrx.toFixed(1)}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    {trade.direction === "Long" ? (
                      <ArrowUpRight className="h-3.5 w-3.5 text-chart-2" />
                    ) : (
                      <ArrowDownRight className="h-3.5 w-3.5 text-destructive" />
                    )}
                    <span className="text-sm">{trade.direction}</span>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {trade.tf}
                </TableCell>
                <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                  {trade.comments || "-"}
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    {trade.chartHTF && (
                      <a
                        href={trade.chartHTF}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground"
                        data-testid={`link-chart-htf-${trade.id}`}
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {trade.chartLTF && (
                      <a
                        href={trade.chartLTF}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground"
                        data-testid={`link-chart-ltf-${trade.id}`}
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {!trade.chartHTF && !trade.chartLTF && (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        data-testid={`button-trade-menu-${trade.id}`}
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEdit(trade)}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onDelete(trade.id)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
