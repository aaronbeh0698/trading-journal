import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";

interface FilterBarProps {
  marketFilter: string;
  sessionFilter: string;
  statusFilter: string;
  searchQuery: string;
  onMarketChange: (value: string) => void;
  onSessionChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onSearchChange: (value: string) => void;
  onClearFilters: () => void;
}

const markets = ["All", "BTC", "ETH", "ZEC", "SOL", "XRP", "DOGE", "EUR/USD", "GBP/USD"];
const sessions = ["All", "NY", "ASIA", "LONDON", "SYDNEY"];
const statuses = ["All", "Win", "Loss"];

export function FilterBar({
  marketFilter,
  sessionFilter,
  statusFilter,
  searchQuery,
  onMarketChange,
  onSessionChange,
  onStatusChange,
  onSearchChange,
  onClearFilters,
}: FilterBarProps) {
  const hasFilters =
    marketFilter !== "All" ||
    sessionFilter !== "All" ||
    statusFilter !== "All" ||
    searchQuery !== "";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search trades..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-64 pl-9"
          data-testid="input-search"
        />
      </div>

      <Select value={marketFilter} onValueChange={onMarketChange}>
        <SelectTrigger className="w-[120px]" data-testid="select-filter-market">
          <SelectValue placeholder="Market" />
        </SelectTrigger>
        <SelectContent>
          {markets.map((m) => (
            <SelectItem key={m} value={m}>
              {m === "All" ? "All Markets" : m}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={sessionFilter} onValueChange={onSessionChange}>
        <SelectTrigger className="w-[120px]" data-testid="select-filter-session">
          <SelectValue placeholder="Session" />
        </SelectTrigger>
        <SelectContent>
          {sessions.map((s) => (
            <SelectItem key={s} value={s}>
              {s === "All" ? "All Sessions" : s}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={statusFilter} onValueChange={onStatusChange}>
        <SelectTrigger className="w-[100px]" data-testid="select-filter-status">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          {statuses.map((s) => (
            <SelectItem key={s} value={s}>
              {s === "All" ? "All Status" : s}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearFilters}
          className="gap-1"
          data-testid="button-clear-filters"
        >
          <X className="h-3 w-3" />
          Clear
        </Button>
      )}
    </div>
  );
}
