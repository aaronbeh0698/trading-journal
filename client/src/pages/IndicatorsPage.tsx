import { useState, useCallback } from "react";
import { BarChart3, Image as ImageIcon, X, Plus, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ToggleBlock } from "@/components/ToggleBlock";
import { ChevronRight } from "lucide-react";

interface ContentBlock {
  id: string;
  type: "text" | "image" | "toggle";
  content: string;
  toggleTitle?: string;
  isOpen?: boolean;
}

const initialBlocks: ContentBlock[] = [
  {
    id: "1",
    type: "text",
    content: `## Technical Indicators Usage Guide

### Moving Averages
- **EMA 21**: Short-term trend direction
- **EMA 50**: Medium-term support/resistance
- **SMA 200**: Long-term trend identifier

### Volume Profile
Used to identify:
- High volume nodes (HVN) - likely support/resistance
- Low volume nodes (LVN) - price moves quickly through
- POC (Point of Control) - fair value area`,
  },
  {
    id: "2",
    type: "toggle",
    content: `- Settings: 14 period
- Overbought: Above 70
- Oversold: Below 30
- Look for divergences at extremes`,
    toggleTitle: "RSI (Relative Strength Index)",
    isOpen: false,
  },
  {
    id: "3",
    type: "toggle",
    content: `- Settings: 12, 26, 9
- Histogram for momentum
- Signal line crossovers for entries
- Zero line for trend bias`,
    toggleTitle: "MACD",
    isOpen: false,
  },
  {
    id: "4",
    type: "toggle",
    content: `Key levels I watch:
- 0.382 - Shallow retracement
- 0.5 - Mid-point
- 0.618 - Deep retracement (most important)
- 0.786 - Very deep, last chance`,
    toggleTitle: "Fibonacci Retracement",
    isOpen: false,
  },
];

export default function IndicatorsPage() {
  const [blocks, setBlocks] = useState<ContentBlock[]>(initialBlocks);

  const handlePaste = useCallback(
    (e: React.ClipboardEvent, blockId: string) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.type.indexOf("image") !== -1) {
          e.preventDefault();
          const file = item.getAsFile();
          if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
              const imageDataUrl = event.target?.result as string;
              const blockIndex = blocks.findIndex((b) => b.id === blockId);
              const newImageBlock: ContentBlock = {
                id: Date.now().toString(),
                type: "image",
                content: imageDataUrl,
              };
              const newBlocks = [...blocks];
              newBlocks.splice(blockIndex + 1, 0, newImageBlock);
              setBlocks(newBlocks);
            };
            reader.readAsDataURL(file);
          }
          return;
        }
      }
    },
    [blocks]
  );

  const handleTextChange = useCallback(
    (blockId: string, content: string) => {
      setBlocks(blocks.map((b) => (b.id === blockId ? { ...b, content } : b)));
    },
    [blocks]
  );

  const addTextBlock = useCallback(() => {
    const newBlock: ContentBlock = {
      id: Date.now().toString(),
      type: "text",
      content: "",
    };
    setBlocks([...blocks, newBlock]);
  }, [blocks]);

  const addToggleBlock = useCallback(() => {
    const newBlock: ContentBlock = {
      id: Date.now().toString(),
      type: "toggle",
      content: "",
      toggleTitle: "Toggle title",
      isOpen: true,
    };
    setBlocks([...blocks, newBlock]);
  }, [blocks]);

  const deleteBlock = useCallback(
    (blockId: string) => {
      if (blocks.length <= 1) return;
      setBlocks(blocks.filter((b) => b.id !== blockId));
    },
    [blocks]
  );

  const updateToggleTitle = useCallback(
    (blockId: string, title: string) => {
      setBlocks(
        blocks.map((b) => (b.id === blockId ? { ...b, toggleTitle: title } : b))
      );
    },
    [blocks]
  );

  const toggleBlockOpen = useCallback(
    (blockId: string) => {
      setBlocks(
        blocks.map((b) => (b.id === blockId ? { ...b, isOpen: !b.isOpen } : b))
      );
    },
    [blocks]
  );

  return (
    <div className="mx-auto max-w-3xl space-y-4 px-8 py-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-chart-5/10">
          <BarChart3 className="h-5 w-5 text-chart-5" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight" data-testid="text-page-title">
            指标用法
          </h1>
          <p className="text-sm text-muted-foreground">
            Reference guide for technical indicators
          </p>
        </div>
      </div>

      <div className="space-y-2 pt-4">
        {blocks.map((block) => (
          <div key={block.id} className="group relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute -left-8 top-1 h-6 w-6 opacity-0 group-hover:opacity-100"
              onClick={() => deleteBlock(block.id)}
              data-testid={`button-delete-block-${block.id}`}
            >
              <X className="h-3 w-3" />
            </Button>

            {block.type === "text" && (
              <Textarea
                value={block.content}
                onChange={(e) => handleTextChange(block.id, e.target.value)}
                onPaste={(e) => handlePaste(e, block.id)}
                placeholder="Start writing or paste an image..."
                className="min-h-[100px] resize-none border-none bg-transparent text-base leading-relaxed placeholder:text-muted-foreground/50 focus-visible:ring-0"
                data-testid={`input-text-block-${block.id}`}
              />
            )}

            {block.type === "image" && (
              <div className="relative my-2 overflow-hidden rounded-lg">
                <img
                  src={block.content}
                  alt="Pasted content"
                  className="max-h-96 w-auto rounded-lg"
                  data-testid={`img-block-${block.id}`}
                />
              </div>
            )}

            {block.type === "toggle" && (
              <div className="my-2">
                <button
                  onClick={() => toggleBlockOpen(block.id)}
                  className="flex w-full items-center gap-1 rounded-md py-1 text-left hover-elevate"
                  data-testid={`toggle-block-${block.id}`}
                >
                  <ChevronRight
                    className={`h-4 w-4 text-muted-foreground transition-transform ${
                      block.isOpen ? "rotate-90" : ""
                    }`}
                  />
                  <input
                    type="text"
                    value={block.toggleTitle || ""}
                    onChange={(e) => {
                      e.stopPropagation();
                      updateToggleTitle(block.id, e.target.value);
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 border-none bg-transparent font-medium focus:outline-none"
                    placeholder="Toggle title"
                    data-testid={`input-toggle-title-${block.id}`}
                  />
                </button>
                {block.isOpen && (
                  <div className="ml-5 mt-1 border-l-2 border-muted pl-3">
                    <Textarea
                      value={block.content}
                      onChange={(e) => handleTextChange(block.id, e.target.value)}
                      onPaste={(e) => handlePaste(e, block.id)}
                      placeholder="Toggle content..."
                      className="min-h-[60px] resize-none border-none bg-transparent text-base leading-relaxed placeholder:text-muted-foreground/50 focus-visible:ring-0"
                      data-testid={`input-toggle-content-${block.id}`}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        <div className="flex gap-2 pt-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={addTextBlock}
            className="gap-1 text-muted-foreground"
            data-testid="button-add-text"
          >
            <Plus className="h-3 w-3" />
            Text
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={addToggleBlock}
            className="gap-1 text-muted-foreground"
            data-testid="button-add-toggle"
          >
            <List className="h-3 w-3" />
            Toggle
          </Button>
        </div>
      </div>
    </div>
  );
}
