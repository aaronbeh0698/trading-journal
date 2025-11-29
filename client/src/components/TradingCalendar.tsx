import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ChevronLeft, ChevronRight, ArrowUpRight, ArrowDownRight } from "lucide-react";
import type { Trade } from "@/lib/types";

interface TradingCalendarProps {
  trades: Trade[];
}

export function TradingCalendar({ trades }: TradingCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const tradesByDate = useMemo(() => {
    const map = new Map<string, Trade[]>();
    trades.forEach((trade) => {
      const existing = map.get(trade.date) || [];
      map.set(trade.date, [...existing, trade]);
    });
    return map;
  }, [trades]);

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const formatDateKey = (day: number) => {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const dayStr = String(day).padStart(2, "0");
    return `${year}-${month}-${dayStr}`;
  };

  const getDayTrades = (day: number) => {
    return tradesByDate.get(formatDateKey(day)) || [];
  };

  const calculateDayPnL = (dayTrades: Trade[]) => {
    return dayTrades.reduce((sum, trade) => sum + trade.pnl, 0);
  };

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold" data-testid="text-calendar-month">
          {monthName}
        </h2>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={prevMonth}
            data-testid="button-prev-month"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={nextMonth}
            data-testid="button-next-month"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {weekDays.map((day) => (
          <div
            key={day}
            className="py-2 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground"
          >
            {day}
          </div>
        ))}

        {Array.from({ length: firstDayOfMonth }).map((_, index) => (
          <div key={`empty-${index}`} className="aspect-square p-1" />
        ))}

        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const dayTrades = getDayTrades(day);
          const hasTrades = dayTrades.length > 0;
          const dayPnL = calculateDayPnL(dayTrades);
          const isToday =
            new Date().toDateString() ===
            new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString();

          if (hasTrades) {
            return (
              <Popover key={day}>
                <PopoverTrigger asChild>
                  <div
                    className={`aspect-square rounded-md p-1.5 hover-elevate cursor-pointer ${
                      isToday ? "ring-1 ring-primary" : ""
                    } bg-muted/50`}
                    data-testid={`button-calendar-day-${day}`}
                  >
                    <div className="flex h-full flex-col">
                      <span
                        className={`text-sm ${
                          isToday ? "font-semibold text-primary" : "text-muted-foreground"
                        }`}
                      >
                        {day}
                      </span>
                      <div className="mt-auto">
                        <p
                          className={`text-xs font-mono font-semibold ${
                            dayPnL >= 0 ? "text-chart-2" : "text-destructive"
                          }`}
                        >
                          {dayPnL >= 0 ? "+" : ""}
                          {dayPnL.toFixed(2)}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {dayTrades.length} trade{dayTrades.length > 1 ? "s" : ""}
                        </p>
                      </div>
                    </div>
                  </div>
                </PopoverTrigger>
                <PopoverContent className="w-72 p-0" align="start">
                  <div className="border-b p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">
                        {new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span
                        className={`font-mono font-semibold ${
                          dayPnL >= 0 ? "text-chart-2" : "text-destructive"
                        }`}
                      >
                        {dayPnL >= 0 ? "+" : ""}
                        {dayPnL.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <div className="max-h-64 overflow-auto">
                    {dayTrades.map((trade) => (
                      <div
                        key={trade.id}
                        className="flex items-center justify-between border-b px-3 py-2 last:border-b-0 hover-elevate"
                        data-testid={`popover-trade-${trade.id}`}
                      >
                        <div className="flex items-center gap-2">
                          {trade.direction === "Long" ? (
                            <ArrowUpRight className="h-3.5 w-3.5 text-chart-2" />
                          ) : (
                            <ArrowDownRight className="h-3.5 w-3.5 text-destructive" />
                          )}
                          <Badge variant="outline" className="font-mono text-xs">
                            {trade.market}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{trade.session}</span>
                        </div>
                        <div className="flex items-center gap-2">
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
                          <span
                            className={`font-mono text-sm font-medium ${
                              trade.pnl >= 0 ? "text-chart-2" : "text-destructive"
                            }`}
                          >
                            {trade.pnl >= 0 ? "+" : ""}
                            {trade.pnl.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            );
          }

          return (
            <div
              key={day}
              className={`aspect-square rounded-md p-1.5 ${
                isToday ? "ring-1 ring-primary" : ""
              }`}
              data-testid={`button-calendar-day-${day}`}
            >
              <span
                className={`text-sm ${
                  isToday ? "font-semibold text-primary" : "text-muted-foreground"
                }`}
              >
                {day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
