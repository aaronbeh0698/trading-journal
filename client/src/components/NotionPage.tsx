import { useState, useCallback, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Plus, List, X, GripVertical } from "lucide-react";
import type { ContentBlock } from "@/lib/pagesStore";

interface NotionPageProps {
  title: string;
  blocks: ContentBlock[];
  onTitleChange: (title: string) => void;
  onBlocksChange: (blocks: ContentBlock[]) => void;
}

export function NotionPage({
  title,
  blocks,
  onTitleChange,
  onBlocksChange,
}: NotionPageProps) {
  const [localBlocks, setLocalBlocks] = useState<ContentBlock[]>(blocks);
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const blockRefs = useRef<Map<string, HTMLTextAreaElement | HTMLInputElement>>(new Map());

  useEffect(() => {
    setLocalBlocks(blocks);
  }, [blocks]);

  const updateBlocks = useCallback(
    (newBlocks: ContentBlock[]) => {
      setLocalBlocks(newBlocks);
      onBlocksChange(newBlocks);
    },
    [onBlocksChange]
  );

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
              const blockIndex = localBlocks.findIndex((b) => b.id === blockId);
              const newImageBlock: ContentBlock = {
                id: Date.now().toString(),
                type: "image",
                content: imageDataUrl,
              };
              const newBlocks = [...localBlocks];
              newBlocks.splice(blockIndex + 1, 0, newImageBlock);
              updateBlocks(newBlocks);
            };
            reader.readAsDataURL(file);
          }
          return;
        }
      }
    },
    [localBlocks, updateBlocks]
  );

  const handleTextChange = useCallback(
    (blockId: string, content: string) => {
      updateBlocks(
        localBlocks.map((b) => (b.id === blockId ? { ...b, content } : b))
      );
    },
    [localBlocks, updateBlocks]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, blockId: string, blockIndex: number) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        const newBlock: ContentBlock = {
          id: Date.now().toString(),
          type: "text",
          content: "",
        };
        const newBlocks = [...localBlocks];
        newBlocks.splice(blockIndex + 1, 0, newBlock);
        updateBlocks(newBlocks);
        
        setTimeout(() => {
          const ref = blockRefs.current.get(newBlock.id);
          ref?.focus();
        }, 0);
      }
      
      if (e.key === "Backspace") {
        const block = localBlocks[blockIndex];
        if (block.content === "" && localBlocks.length > 1) {
          e.preventDefault();
          const newBlocks = localBlocks.filter((b) => b.id !== blockId);
          updateBlocks(newBlocks);
          
          if (blockIndex > 0) {
            setTimeout(() => {
              const prevBlock = newBlocks[blockIndex - 1];
              const ref = blockRefs.current.get(prevBlock.id);
              ref?.focus();
            }, 0);
          }
        }
      }
    },
    [localBlocks, updateBlocks]
  );

  const addBlock = useCallback(
    (type: "text" | "toggle") => {
      const newBlock: ContentBlock = {
        id: Date.now().toString(),
        type,
        content: "",
        ...(type === "toggle" ? { toggleTitle: "", isOpen: true } : {}),
      };
      updateBlocks([...localBlocks, newBlock]);
      
      setTimeout(() => {
        const ref = blockRefs.current.get(newBlock.id);
        ref?.focus();
      }, 0);
    },
    [localBlocks, updateBlocks]
  );

  const deleteBlock = useCallback(
    (blockId: string) => {
      if (localBlocks.length <= 1) return;
      updateBlocks(localBlocks.filter((b) => b.id !== blockId));
    },
    [localBlocks, updateBlocks]
  );

  const updateToggleTitle = useCallback(
    (blockId: string, toggleTitle: string) => {
      updateBlocks(
        localBlocks.map((b) => (b.id === blockId ? { ...b, toggleTitle } : b))
      );
    },
    [localBlocks, updateBlocks]
  );

  const toggleBlockOpen = useCallback(
    (blockId: string) => {
      updateBlocks(
        localBlocks.map((b) =>
          b.id === blockId ? { ...b, isOpen: !b.isOpen } : b
        )
      );
    },
    [localBlocks, updateBlocks]
  );

  return (
    <div className="mx-auto max-w-3xl px-8 py-8">
      <input
        type="text"
        value={title}
        onChange={(e) => onTitleChange(e.target.value)}
        placeholder="Untitled"
        className="mb-6 w-full border-none bg-transparent text-4xl font-bold tracking-tight placeholder:text-muted-foreground/40 focus:outline-none"
        data-testid="input-page-title"
      />

      <div className="space-y-1">
        {localBlocks.map((block, index) => (
          <div
            key={block.id}
            className="group relative flex items-start gap-1"
            onMouseEnter={() => setActiveBlockId(block.id)}
            onMouseLeave={() => setActiveBlockId(null)}
          >
            <div
              className={`flex w-6 shrink-0 items-center justify-center pt-2 opacity-0 transition-opacity ${
                activeBlockId === block.id ? "group-hover:opacity-100" : ""
              }`}
            >
              <GripVertical className="h-4 w-4 cursor-grab text-muted-foreground/50" />
            </div>

            <div className="flex-1">
              {block.type === "text" && (
                <textarea
                  ref={(el) => {
                    if (el) blockRefs.current.set(block.id, el);
                  }}
                  value={block.content}
                  onChange={(e) => handleTextChange(block.id, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, block.id, index)}
                  onPaste={(e) => handlePaste(e, block.id)}
                  placeholder="Type '/' for commands, or just start typing..."
                  className="min-h-[28px] w-full resize-none border-none bg-transparent py-1 text-base leading-relaxed placeholder:text-muted-foreground/40 focus:outline-none"
                  rows={1}
                  style={{
                    height: "auto",
                    overflow: "hidden",
                  }}
                  onInput={(e) => {
                    const target = e.target as HTMLTextAreaElement;
                    target.style.height = "auto";
                    target.style.height = target.scrollHeight + "px";
                  }}
                  data-testid={`input-block-${block.id}`}
                />
              )}

              {block.type === "image" && (
                <div className="relative my-2">
                  <img
                    src={block.content}
                    alt="Pasted content"
                    className="max-h-96 w-auto rounded-lg"
                    data-testid={`img-block-${block.id}`}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-2 h-6 w-6 bg-background/80 opacity-0 group-hover:opacity-100"
                    onClick={() => deleteBlock(block.id)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              )}

              {block.type === "toggle" && (
                <div className="py-1">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => toggleBlockOpen(block.id)}
                      className="shrink-0 rounded p-0.5 hover:bg-muted"
                    >
                      <ChevronRight
                        className={`h-4 w-4 text-muted-foreground transition-transform ${
                          block.isOpen ? "rotate-90" : ""
                        }`}
                      />
                    </button>
                    <input
                      ref={(el) => {
                        if (el) blockRefs.current.set(block.id, el);
                      }}
                      type="text"
                      value={block.toggleTitle || ""}
                      onChange={(e) => updateToggleTitle(block.id, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          toggleBlockOpen(block.id);
                        }
                      }}
                      placeholder="Toggle"
                      className="flex-1 border-none bg-transparent font-medium placeholder:text-muted-foreground/40 focus:outline-none"
                      data-testid={`input-toggle-title-${block.id}`}
                    />
                  </div>
                  {block.isOpen && (
                    <div className="ml-5 mt-1 border-l-2 border-muted pl-3">
                      <textarea
                        value={block.content}
                        onChange={(e) => handleTextChange(block.id, e.target.value)}
                        onPaste={(e) => handlePaste(e, block.id)}
                        placeholder="Empty toggle. Click to add content."
                        className="min-h-[28px] w-full resize-none border-none bg-transparent py-1 text-base leading-relaxed placeholder:text-muted-foreground/40 focus:outline-none"
                        rows={1}
                        style={{
                          height: "auto",
                          overflow: "hidden",
                        }}
                        onInput={(e) => {
                          const target = e.target as HTMLTextAreaElement;
                          target.style.height = "auto";
                          target.style.height = target.scrollHeight + "px";
                        }}
                        data-testid={`input-toggle-content-${block.id}`}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {activeBlockId === block.id && localBlocks.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 shrink-0 opacity-0 group-hover:opacity-100"
                onClick={() => deleteBlock(block.id)}
              >
                <X className="h-3 w-3" />
              </Button>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => addBlock("text")}
          className="gap-1 text-muted-foreground"
          data-testid="button-add-text"
        >
          <Plus className="h-3 w-3" />
          Text
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => addBlock("toggle")}
          className="gap-1 text-muted-foreground"
          data-testid="button-add-toggle"
        >
          <List className="h-3 w-3" />
          Toggle
        </Button>
      </div>
    </div>
  );
}
