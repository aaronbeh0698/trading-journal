import { DocumentPage } from "../DocumentPage";

export default function DocumentPageExample() {
  const handleTitleChange = (title: string) => {
    console.log("Title changed:", title);
  };

  const handleContentChange = (content: string) => {
    console.log("Content changed:", content);
  };

  return (
    <DocumentPage
      title="Trading Reflection"
      content="## Weekly Review

This week was profitable overall. Key observations:

1. Best trades came during NY session
2. BTC showed strong momentum on higher timeframes
3. Need to improve risk management on counter-trend trades

### Lessons Learned
- Wait for confirmation before entering
- Don't chase moves after missing initial entry
- Review HTF context before each trade"
      placeholder="Write your trading thoughts here..."
      onTitleChange={handleTitleChange}
      onContentChange={handleContentChange}
    />
  );
}
