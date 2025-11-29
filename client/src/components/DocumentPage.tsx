import { useState, useCallback } from "react";
import { Textarea } from "@/components/ui/textarea";

interface DocumentPageProps {
  title: string;
  content: string;
  onTitleChange?: (title: string) => void;
  onContentChange?: (content: string) => void;
  placeholder?: string;
}

export function DocumentPage({
  title,
  content,
  onTitleChange,
  onContentChange,
  placeholder = "Start writing...",
}: DocumentPageProps) {
  const [localTitle, setLocalTitle] = useState(title);
  const [localContent, setLocalContent] = useState(content);

  const handleTitleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newTitle = e.target.value;
      setLocalTitle(newTitle);
      onTitleChange?.(newTitle);
    },
    [onTitleChange]
  );

  const handleContentChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newContent = e.target.value;
      setLocalContent(newContent);
      onContentChange?.(newContent);
    },
    [onContentChange]
  );

  return (
    <div className="mx-auto max-w-3xl px-8 py-12">
      <input
        type="text"
        value={localTitle}
        onChange={handleTitleChange}
        placeholder="Untitled"
        className="mb-8 w-full border-none bg-transparent text-4xl font-bold tracking-tight placeholder:text-muted-foreground/50 focus:outline-none"
        data-testid="input-document-title"
      />
      <Textarea
        value={localContent}
        onChange={handleContentChange}
        placeholder={placeholder}
        className="min-h-[60vh] resize-none border-none bg-transparent text-base leading-relaxed placeholder:text-muted-foreground/50 focus-visible:ring-0"
        data-testid="input-document-content"
      />
    </div>
  );
}
