import { useState } from "react";
import { ChevronRight } from "lucide-react";

interface ToggleBlockProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function ToggleBlock({ title, children, defaultOpen = false }: ToggleBlockProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="my-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center gap-1 rounded-md py-1 text-left hover-elevate"
        data-testid={`toggle-${title.toLowerCase().replace(/\s+/g, "-")}`}
      >
        <ChevronRight
          className={`h-4 w-4 text-muted-foreground transition-transform ${
            isOpen ? "rotate-90" : ""
          }`}
        />
        <span className="font-medium">{title}</span>
      </button>
      {isOpen && (
        <div className="ml-5 mt-1 border-l-2 border-muted pl-3">
          {children}
        </div>
      )}
    </div>
  );
}
