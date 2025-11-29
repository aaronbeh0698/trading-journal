import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Trade } from "@/lib/types";

interface TradingCalendarProps {
  trades: Trade[];
  onDayClick?: (date: string) => void;
}

export function TradingCalendar({ trades, onDayClick }: TradingCalendarProps) {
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
          const wins = dayTrades.filter((t) => t.status === "Win").length;
          const losses = dayTrades.filter((t) => t.status === "Loss").length;
          const isToday =
            new Date().toDateString() ===
            new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString();

          return (
            <div
              key={day}
              className={`aspect-square rounded-md p-1.5 hover-elevate cursor-pointer ${
                isToday ? "ring-1 ring-primary" : ""
              } ${hasTrades ? "bg-muted/50" : ""}`}
              onClick={() => onDayClick?.(formatDateKey(day))}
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
                {hasTrades && (
                  <div className="mt-auto space-y-0.5">
                    <div className="flex gap-0.5">
                      {wins > 0 && (
                        <div className="h-1.5 flex-1 rounded-full bg-chart-2" />
                      )}
                      {losses > 0 && (
                        <div className="h-1.5 flex-1 rounded-full bg-destructive" />
                      )}
                    </div>
                    <p
                      className={`text-[10px] font-mono ${
                        dayPnL >= 0 ? "text-chart-2" : "text-destructive"
                      }`}
                    >
                      {dayPnL >= 0 ? "+" : ""}
                      {dayPnL.toFixed(0)}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
