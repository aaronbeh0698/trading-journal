import { useState } from "react";
import { TradeDialog } from "../TradeDialog";
import { Button } from "@/components/ui/button";
import type { Trade } from "@/lib/types";

export default function TradeDialogExample() {
  const [open, setOpen] = useState(true);

  const handleSave = (trade: Omit<Trade, "id"> | Trade) => {
    console.log("Trade saved:", trade);
  };

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Trade Dialog</Button>
      <TradeDialog open={open} onOpenChange={setOpen} onSave={handleSave} />
    </div>
  );
}
