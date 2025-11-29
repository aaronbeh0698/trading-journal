import { useState, useCallback, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Plus, List, X, GripVertical, Table } from "lucide-react";
import type { ContentBlock } from "@/lib/pagesStore";

interface TableData {
  headers: string[];
  rows: string[][];
}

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
    (type: "text" | "toggle" | "table") => {
      let newBlock: ContentBlock;
      
      if (type === "table") {
        const tableData: TableData = {
          headers: ["Column 1", "Column 2", "Column 3"],
          rows: [["", "", ""], ["", "", ""]],
        };
        newBlock = {
          id: Date.now().toString(),
          type: "table",
          content: JSON.stringify(tableData),
        };
      } else if (type === "toggle") {
        newBlock = {
          id: Date.now().toString(),
          type: "toggle",
          content: "",
          toggleTitle: "",
          isOpen: true,
        };
      } else {
        newBlock = {
          id: Date.now().toString(),
          type: "text",
          content: "",
        };
      }
      
      updateBlocks([...localBlocks, newBlock]);
      
      if (type !== "table") {
        setTimeout(() => {
          const ref = blockRefs.current.get(newBlock.id);
          ref?.focus();
        }, 0);
      }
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

  const updateTableData = useCallback(
    (blockId: string, tableData: TableData) => {
      updateBlocks(
        localBlocks.map((b) =>
          b.id === blockId ? { ...b, content: JSON.stringify(tableData) } : b
        )
      );
    },
    [localBlocks, updateBlocks]
  );

  const renderTableBlock = (block: ContentBlock) => {
    let tableData: TableData;
    try {
      tableData = JSON.parse(block.content);
    } catch {
      tableData = { headers: ["Column 1", "Column 2"], rows: [["", ""]] };
    }

    const updateCell = (rowIndex: number, colIndex: number, value: string) => {
      const newRows = [...tableData.rows];
      newRows[rowIndex] = [...newRows[rowIndex]];
      newRows[rowIndex][colIndex] = value;
      updateTableData(block.id, { ...tableData, rows: newRows });
    };

    const updateHeader = (colIndex: number, value: string) => {
      const newHeaders = [...tableData.headers];
      newHeaders[colIndex] = value;
      updateTableData(block.id, { ...tableData, headers: newHeaders });
    };

    const addRow = () => {
      const newRow = new Array(tableData.headers.length).fill("");
      updateTableData(block.id, {
        ...tableData,
        rows: [...tableData.rows, newRow],
      });
    };

    const addColumn = () => {
      const newHeaders = [...tableData.headers, `Column ${tableData.headers.length + 1}`];
      const newRows = tableData.rows.map((row) => [...row, ""]);
      updateTableData(block.id, { headers: newHeaders, rows: newRows });
    };

    return (
      <div className="my-2 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              {tableData.headers.map((header, colIndex) => (
                <th
                  key={colIndex}
                  className="border border-border bg-muted/50 p-0"
                >
                  <input
                    type="text"
                    value={header}
                    onChange={(e) => updateHeader(colIndex, e.target.value)}
                    className="w-full border-none bg-transparent px-2 py-1.5 font-medium focus:outline-none"
                    data-testid={`input-table-header-${block.id}-${colIndex}`}
                  />
                </th>
              ))}
              <th className="w-8 border border-border bg-muted/50 p-0">
                <button
                  onClick={addColumn}
                  className="flex h-full w-full items-center justify-center py-1.5 text-muted-foreground hover:text-foreground"
                  data-testid={`button-add-column-${block.id}`}
                >
                  <Plus className="h-3 w-3" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {tableData.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, colIndex) => (
                  <td key={colIndex} className="border border-border p-0">
                    <input
                      type="text"
                      value={cell}
                      onChange={(e) => updateCell(rowIndex, colIndex, e.target.value)}
                      className="w-full border-none bg-transparent px-2 py-1.5 focus:outline-none"
                      data-testid={`input-table-cell-${block.id}-${rowIndex}-${colIndex}`}
                    />
                  </td>
                ))}
                <td className="w-8 border border-border"></td>
              </tr>
            ))}
            <tr>
              <td
                colSpan={tableData.headers.length + 1}
                className="border border-border p-0"
              >
                <button
                  onClick={addRow}
                  className="flex w-full items-center justify-center gap-1 py-1 text-xs text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                  data-testid={`button-add-row-${block.id}`}
                >
                  <Plus className="h-3 w-3" />
                  New row
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-3xl px-8 py-8">
      <input
        type="text"
        value={title}
        onChange={(e) => onTitleChange(e.target.value)}
        placeholder="Untitled"
        className="mb-4 w-full border-none bg-transparent text-4xl font-bold tracking-tight placeholder:text-muted-foreground/40 focus:outline-none"
        data-testid="input-page-title"
      />

      <div>
        {localBlocks.map((block, index) => (
          <div
            key={block.id}
            className="group relative flex items-start"
            onMouseEnter={() => setActiveBlockId(block.id)}
            onMouseLeave={() => setActiveBlockId(null)}
          >
            <div
              className={`flex w-6 shrink-0 items-center justify-center opacity-0 transition-opacity ${
                activeBlockId === block.id ? "group-hover:opacity-100" : ""
              }`}
              style={{ paddingTop: block.type === "text" ? "2px" : "6px" }}
            >
              <GripVertical className="h-4 w-4 cursor-grab text-muted-foreground/50" />
            </div>

            <div className="flex-1 min-w-0">
              {block.type === "text" && (
                <textarea
                  ref={(el) => {
                    if (el) blockRefs.current.set(block.id, el);
                  }}
                  value={block.content}
                  onChange={(e) => handleTextChange(block.id, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, block.id, index)}
                  onPaste={(e) => handlePaste(e, block.id)}
                  placeholder={index === 0 ? "Type '/' for commands, or just start typing..." : ""}
                  className="w-full resize-none border-none bg-transparent py-0.5 text-base leading-normal placeholder:text-muted-foreground/40 focus:outline-none"
                  rows={1}
                  style={{
                    height: "auto",
                    overflow: "hidden",
                    minHeight: "24px",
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
                <div className="relative my-1">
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
                <div className="py-0.5">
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
                    <div className="ml-5 border-l-2 border-muted pl-3">
                      <textarea
                        value={block.content}
                        onChange={(e) => handleTextChange(block.id, e.target.value)}
                        onPaste={(e) => handlePaste(e, block.id)}
                        placeholder="Empty toggle. Click to add content."
                        className="w-full resize-none border-none bg-transparent py-0.5 text-base leading-normal placeholder:text-muted-foreground/40 focus:outline-none"
                        rows={1}
                        style={{
                          height: "auto",
                          overflow: "hidden",
                          minHeight: "24px",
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

              {block.type === "table" && renderTableBlock(block)}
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

      <div className="mt-2 flex gap-2">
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
        <Button
          variant="ghost"
          size="sm"
          onClick={() => addBlock("table")}
          className="gap-1 text-muted-foreground"
          data-testid="button-add-table"
        >
          <Table className="h-3 w-3" />
          Table
        </Button>
      </div>
    </div>
  );
}
