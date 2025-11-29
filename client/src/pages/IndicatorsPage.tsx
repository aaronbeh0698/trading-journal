import { useState } from "react";
import { BarChart3 } from "lucide-react";
import { DocumentPage } from "@/components/DocumentPage";

// todo: remove mock functionality
const initialContent = `## Technical Indicators Usage Guide

### Moving Averages
- **EMA 21**: Short-term trend direction
- **EMA 50**: Medium-term support/resistance
- **SMA 200**: Long-term trend identifier

### Volume Profile
Used to identify:
- High volume nodes (HVN) - likely support/resistance
- Low volume nodes (LVN) - price moves quickly through
- POC (Point of Control) - fair value area

### RSI (Relative Strength Index)
- Settings: 14 period
- Overbought: Above 70
- Oversold: Below 30
- Look for divergences at extremes

### MACD
- Settings: 12, 26, 9
- Histogram for momentum
- Signal line crossovers for entries
- Zero line for trend bias

### Fibonacci Retracement
Key levels I watch:
- 0.382 - Shallow retracement
- 0.5 - Mid-point
- 0.618 - Deep retracement (most important)
- 0.786 - Very deep, last chance

### Market Structure
- Higher Highs / Higher Lows = Uptrend
- Lower Highs / Lower Lows = Downtrend
- Break of Structure (BOS) = Trend change signal

### Order Blocks
- Last bearish candle before bullish move = Bullish OB
- Last bullish candle before bearish move = Bearish OB
- Use for entry zones on pullbacks`;

export default function IndicatorsPage() {
  const [title, setTitle] = useState("指标用法");
  const [content, setContent] = useState(initialContent);

  return (
    <div>
      <div className="flex items-center gap-3 px-8 pt-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-chart-5/10">
          <BarChart3 className="h-5 w-5 text-chart-5" />
        </div>
        <p className="text-sm text-muted-foreground">Reference guide for technical indicators</p>
      </div>
      <DocumentPage
        title={title}
        content={content}
        onTitleChange={setTitle}
        onContentChange={setContent}
        placeholder="Document your indicator usage here..."
      />
    </div>
  );
}
