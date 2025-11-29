import { useState } from "react";
import { FilterBar } from "../FilterBar";

export default function FilterBarExample() {
  const [marketFilter, setMarketFilter] = useState("All");
  const [sessionFilter, setSessionFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const handleClearFilters = () => {
    setMarketFilter("All");
    setSessionFilter("All");
    setStatusFilter("All");
    setSearchQuery("");
    console.log("Filters cleared");
  };

  return (
    <FilterBar
      marketFilter={marketFilter}
      sessionFilter={sessionFilter}
      statusFilter={statusFilter}
      searchQuery={searchQuery}
      onMarketChange={(v) => {
        setMarketFilter(v);
        console.log("Market filter:", v);
      }}
      onSessionChange={(v) => {
        setSessionFilter(v);
        console.log("Session filter:", v);
      }}
      onStatusChange={(v) => {
        setStatusFilter(v);
        console.log("Status filter:", v);
      }}
      onSearchChange={(v) => {
        setSearchQuery(v);
        console.log("Search query:", v);
      }}
      onClearFilters={handleClearFilters}
    />
  );
}
