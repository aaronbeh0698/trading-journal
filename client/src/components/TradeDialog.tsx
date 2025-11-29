import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Trade } from "@/lib/types";

interface TradeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trade?: Trade | null;
  onSave: (trade: Omit<Trade, "id"> | Trade) => void;
}

const markets = ["BTC", "ETH", "ZEC", "SOL", "XRP", "DOGE", "EUR/USD", "GBP/USD"];
const sessions = ["NY", "ASIA", "LONDON", "SYDNEY"];
const timeframes = ["1m", "5m", "15m", "1H", "4H", "1D", "1W"];

export function TradeDialog({ open, onOpenChange, trade, onSave }: TradeDialogProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    market: "BTC",
    session: "NY",
    status: "Win" as "Win" | "Loss",
    pnl: 0,
    rr: 0,
    rrx: 0,
    direction: "Long" as "Long" | "Short",
    tf: "15m",
    comments: "",
    chartHTF: "",
    chartLTF: "",
  });

  useEffect(() => {
    if (trade) {
      setFormData({
        date: trade.date,
        market: trade.market,
        session: trade.session,
        status: trade.status,
        pnl: trade.pnl,
        rr: trade.rr,
        rrx: trade.rrx,
        direction: trade.direction,
        tf: trade.tf,
        comments: trade.comments,
        chartHTF: trade.chartHTF,
        chartLTF: trade.chartLTF,
      });
    } else {
      setFormData({
        date: new Date().toISOString().split("T")[0],
        market: "BTC",
        session: "NY",
        status: "Win",
        pnl: 0,
        rr: 0,
        rrx: 0,
        direction: "Long",
        tf: "15m",
        comments: "",
        chartHTF: "",
        chartLTF: "",
      });
    }
  }, [trade, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trade) {
      onSave({ ...formData, id: trade.id });
    } else {
      onSave(formData);
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle data-testid="text-dialog-title">
            {trade ? "Edit Trade" : "New Trade"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                data-testid="input-date"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="market">Market</Label>
              <Select
                value={formData.market}
                onValueChange={(value) => setFormData({ ...formData, market: value })}
              >
                <SelectTrigger data-testid="select-market">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {markets.map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="session">Session</Label>
              <Select
                value={formData.session}
                onValueChange={(value) => setFormData({ ...formData, session: value })}
              >
                <SelectTrigger data-testid="select-session">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sessions.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: "Win" | "Loss") =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger data-testid="select-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Win">Win</SelectItem>
                  <SelectItem value="Loss">Loss</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="direction">Direction</Label>
              <Select
                value={formData.direction}
                onValueChange={(value: "Long" | "Short") =>
                  setFormData({ ...formData, direction: value })
                }
              >
                <SelectTrigger data-testid="select-direction">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Long">Long</SelectItem>
                  <SelectItem value="Short">Short</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tf">Timeframe</Label>
              <Select
                value={formData.tf}
                onValueChange={(value) => setFormData({ ...formData, tf: value })}
              >
                <SelectTrigger data-testid="select-tf">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {timeframes.map((tf) => (
                    <SelectItem key={tf} value={tf}>
                      {tf}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="pnl">P/L</Label>
              <Input
                id="pnl"
                type="number"
                step="0.01"
                value={formData.pnl}
                onChange={(e) => setFormData({ ...formData, pnl: parseFloat(e.target.value) || 0 })}
                data-testid="input-pnl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rr">RR</Label>
              <Input
                id="rr"
                type="number"
                step="0.1"
                value={formData.rr}
                onChange={(e) => setFormData({ ...formData, rr: parseFloat(e.target.value) || 0 })}
                data-testid="input-rr"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rrx">RRx</Label>
              <Input
                id="rrx"
                type="number"
                step="0.1"
                value={formData.rrx}
                onChange={(e) => setFormData({ ...formData, rrx: parseFloat(e.target.value) || 0 })}
                data-testid="input-rrx"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="comments">Comments</Label>
            <Textarea
              id="comments"
              value={formData.comments}
              onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
              placeholder="Trade notes and observations..."
              className="resize-none"
              rows={3}
              data-testid="input-comments"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="chartHTF">Chart HTF (Link)</Label>
              <Input
                id="chartHTF"
                type="url"
                value={formData.chartHTF}
                onChange={(e) => setFormData({ ...formData, chartHTF: e.target.value })}
                placeholder="https://..."
                data-testid="input-chart-htf"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="chartLTF">Chart LTF (Link)</Label>
              <Input
                id="chartLTF"
                type="url"
                value={formData.chartLTF}
                onChange={(e) => setFormData({ ...formData, chartLTF: e.target.value })}
                placeholder="https://..."
                data-testid="input-chart-ltf"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button type="submit" data-testid="button-save-trade">
              {trade ? "Save Changes" : "Add Trade"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
