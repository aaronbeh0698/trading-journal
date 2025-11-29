import { useState, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ToggleBlock } from "./ToggleBlock";
import { ChevronRight, Image as ImageIcon, List, X, Plus } from "lucide-react";

interface ContentBlock {
  id: string;
  type: "text" | "image" | "toggle";
  content: string;
  children?: ContentBlock[];
  toggleTitle?: string;
  isOpen?: boolean;
}

interface RichDocumentEditorProps {
  initialContent?: ContentBlock[];
  onChange?: (blocks: ContentBlock[]) => void;
  placeholder?: string;
}

export function RichDocumentEditor({
  initialContent = [],
  onChange,
  placeholder = "Start writing or paste an image...",
}: RichDocumentEditorProps) {
  const [blocks, setBlocks] = useState<ContentBlock[]>(
    initialContent.length > 0
      ? initialContent
      : [{ id: "1", type: "text", content: "" }]
  );
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateBlocks = useCallback(
    (newBlocks: ContentBlock[]) => {
      setBlocks(newBlocks);
      onChange?.(newBlocks);
    },
    [onChange]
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
              const blockIndex = blocks.findIndex((b) => b.id === blockId);
              const newImageBlock: ContentBlock = {
                id: Date.now().toString(),
                type: "image",
                content: imageDataUrl,
              };
              const newBlocks = [...blocks];
              newBlocks.splice(blockIndex + 1, 0, newImageBlock);
              updateBlocks(newBlocks);
            };
            reader.readAsDataURL(file);
          }
          return;
        }
      }
    },
    [blocks, updateBlocks]
  );

  const handleTextChange = useCallback(
    (blockId: string, content: string) => {
      updateBlocks(
        blocks.map((b) => (b.id === blockId ? { ...b, content } : b))
      );
    },
    [blocks, updateBlocks]
  );

  const addTextBlock = useCallback(() => {
    const newBlock: ContentBlock = {
      id: Date.now().toString(),
      type: "text",
      content: "",
    };
    updateBlocks([...blocks, newBlock]);
  }, [blocks, updateBlocks]);

  const addToggleBlock = useCallback(() => {
    const newBlock: ContentBlock = {
      id: Date.now().toString(),
      type: "toggle",
      content: "",
      toggleTitle: "Toggle title",
      isOpen: true,
    };
    updateBlocks([...blocks, newBlock]);
  }, [blocks, updateBlocks]);

  const deleteBlock = useCallback(
    (blockId: string) => {
      if (blocks.length <= 1) return;
      updateBlocks(blocks.filter((b) => b.id !== blockId));
    },
    [blocks, updateBlocks]
  );

  const updateToggleTitle = useCallback(
    (blockId: string, title: string) => {
      updateBlocks(
        blocks.map((b) =>
          b.id === blockId ? { ...b, toggleTitle: title } : b
        )
      );
    },
    [blocks, updateBlocks]
  );

  const toggleBlockOpen = useCallback(
    (blockId: string) => {
      updateBlocks(
        blocks.map((b) =>
          b.id === blockId ? { ...b, isOpen: !b.isOpen } : b
        )
      );
    },
    [blocks, updateBlocks]
  );

  return (
    <div className="space-y-2">
      {blocks.map((block, index) => (
        <div
          key={block.id}
          className="group relative"
          onMouseEnter={() => setActiveBlockId(block.id)}
          onMouseLeave={() => setActiveBlockId(null)}
        >
          {activeBlockId === block.id && blocks.length > 1 && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute -left-8 top-1 h-6 w-6 opacity-0 group-hover:opacity-100"
              onClick={() => deleteBlock(block.id)}
              data-testid={`button-delete-block-${block.id}`}
            >
              <X className="h-3 w-3" />
            </Button>
          )}

          {block.type === "text" && (
            <Textarea
              value={block.content}
              onChange={(e) => handleTextChange(block.id, e.target.value)}
              onPaste={(e) => handlePaste(e, block.id)}
              placeholder={index === 0 ? placeholder : "Continue writing..."}
              className="min-h-[80px] resize-none border-none bg-transparent text-base leading-relaxed placeholder:text-muted-foreground/50 focus-visible:ring-0"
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

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
              const imageDataUrl = event.target?.result as string;
              const newImageBlock: ContentBlock = {
                id: Date.now().toString(),
                type: "image",
                content: imageDataUrl,
              };
              updateBlocks([...blocks, newImageBlock]);
            };
            reader.readAsDataURL(file);
          }
        }}
      />
    </div>
  );
}
