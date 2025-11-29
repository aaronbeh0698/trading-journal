import { useState } from "react";
import { BookOpen } from "lucide-react";
import { DocumentPage } from "@/components/DocumentPage";

// todo: remove mock functionality
const initialContent = `## Weekly Trading Review

### What Went Well
- Followed my trading plan consistently
- Managed risk properly on all trades
- Best entries came during NY session open

### Areas for Improvement
- Need to be more patient with entries
- Avoid trading during low-volume periods
- Review HTF context more thoroughly before each trade

### Key Observations
1. BTC showing strong correlation with traditional markets
2. Higher win rate on trend-following setups
3. Counter-trend trades require tighter stops

### Goals for Next Week
- Focus on A+ setups only
- Maximum 3 trades per day
- Journal each trade within 1 hour of closing`;

export default function ReflectionPage() {
  const [title, setTitle] = useState("交易反思");
  const [content, setContent] = useState(initialContent);

  return (
    <div>
      <div className="flex items-center gap-3 px-8 pt-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-chart-2/10">
          <BookOpen className="h-5 w-5 text-chart-2" />
        </div>
        <p className="text-sm text-muted-foreground">Document your trading insights</p>
      </div>
      <DocumentPage
        title={title}
        content={content}
        onTitleChange={setTitle}
        onContentChange={setContent}
        placeholder="Write your trading reflections here..."
      />
    </div>
  );
}
