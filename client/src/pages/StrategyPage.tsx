import { useState } from "react";
import { Target } from "lucide-react";
import { DocumentPage } from "@/components/DocumentPage";

// todo: remove mock functionality
const initialContent = `## My Trading Strategy

### Core Principles
1. Trade with the trend on higher timeframes
2. Wait for clear structure breaks before entry
3. Risk no more than 1% per trade

### Entry Criteria
- HTF trend alignment (4H/Daily)
- LTF structure break (15m/1H)
- Volume confirmation
- Clean invalidation level

### Position Sizing
- Base risk: 1% of account
- Reduced risk: 0.5% for counter-trend
- Increased risk: 1.5% for A+ setups

### Exit Strategy
- Take partial profits at 1R
- Move stop to breakeven after 1R
- Trail stop using structure
- Full exit at target or trail stop hit

### Markets I Trade
- BTC/USD (Primary)
- ETH/USD (Secondary)
- SOL/USD (Selective)

### Session Focus
- NY Session: Most active
- London/NY Overlap: High probability
- Asia: Only for swing trades`;

export default function StrategyPage() {
  const [title, setTitle] = useState("策略模型");
  const [content, setContent] = useState(initialContent);

  return (
    <div>
      <div className="flex items-center gap-3 px-8 pt-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
          <Target className="h-5 w-5 text-primary" />
        </div>
        <p className="text-sm text-muted-foreground">Define and refine your trading strategy</p>
      </div>
      <DocumentPage
        title={title}
        content={content}
        onTitleChange={setTitle}
        onContentChange={setContent}
        placeholder="Document your trading strategy here..."
      />
    </div>
  );
}
