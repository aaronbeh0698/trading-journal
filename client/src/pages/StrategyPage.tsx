import { useState, useCallback } from "react";
import { Target, Plus, ArrowLeft, Image as ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ToggleBlock } from "@/components/ToggleBlock";
import { useStrategySetups, type StrategySetup } from "@/lib/strategyStore";

function SetupDetailView({
  setup,
  onBack,
  onUpdate,
}: {
  setup: StrategySetup;
  onBack: () => void;
  onUpdate: (setup: StrategySetup) => void;
}) {
  const [imageUrl, setImageUrl] = useState(setup.imageUrl);
  const [sampleModelUrl, setSampleModelUrl] = useState(setup.sampleModelUrl);

  const handleImagePaste = useCallback(
    (e: React.ClipboardEvent, field: "image" | "sampleModel") => {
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
              const dataUrl = event.target?.result as string;
              if (field === "image") {
                setImageUrl(dataUrl);
                onUpdate({ ...setup, imageUrl: dataUrl });
              } else {
                setSampleModelUrl(dataUrl);
                onUpdate({ ...setup, sampleModelUrl: dataUrl });
              }
            };
            reader.readAsDataURL(file);
          }
          return;
        }
      }
    },
    [setup, onUpdate]
  );

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6">
      <Button
        variant="ghost"
        size="sm"
        onClick={onBack}
        className="gap-1"
        data-testid="button-back"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      <div>
        <h1 className="text-3xl font-bold tracking-tight" data-testid="text-setup-title">
          {setup.title}
        </h1>

        <div className="mt-3 flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Tags</span>
          {setup.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div
          className="rounded-lg border bg-muted/30 p-4"
          onPaste={(e) => handleImagePaste(e, "image")}
        >
          {imageUrl ? (
            <div className="relative">
              <img
                src={imageUrl}
                alt="Setup chart"
                className="max-h-64 w-auto rounded-md"
                data-testid="img-setup-chart"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2 h-6 w-6 bg-background/80"
                onClick={() => {
                  setImageUrl("");
                  onUpdate({ ...setup, imageUrl: "" });
                }}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ) : (
            <div className="flex h-40 flex-col items-center justify-center text-muted-foreground">
              <ImageIcon className="mb-2 h-8 w-8" />
              <p className="text-sm">Paste chart image here (Ctrl+V)</p>
            </div>
          )}
        </div>

        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{setup.explanation}</p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold">Rules</h2>
          <ol className="list-inside list-decimal space-y-2">
            {setup.rules.map((rule, index) => (
              <li key={index} className="text-sm leading-relaxed">
                {rule}
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold">Sample Model</h2>
          <div
            className="rounded-lg border bg-muted/30 p-4"
            onPaste={(e) => handleImagePaste(e, "sampleModel")}
          >
            {sampleModelUrl ? (
              <div className="relative">
                <img
                  src={sampleModelUrl}
                  alt="Sample model"
                  className="max-h-80 w-auto rounded-md"
                  data-testid="img-sample-model"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-2 h-6 w-6 bg-background/80"
                  onClick={() => {
                    setSampleModelUrl("");
                    onUpdate({ ...setup, sampleModelUrl: "" });
                  }}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            ) : (
              <div className="flex h-40 flex-col items-center justify-center text-muted-foreground">
                <ImageIcon className="mb-2 h-8 w-8" />
                <p className="text-sm">Paste sample model image here (Ctrl+V)</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StrategyPage() {
  const { setups, addSetup, updateSetup } = useStrategySetups();
  const [selectedSetup, setSelectedSetup] = useState<StrategySetup | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newSetupData, setNewSetupData] = useState({
    title: "",
    tags: "",
    explanation: "",
    rules: "",
  });

  const handleAddSetup = () => {
    setNewSetupData({
      title: "",
      tags: "",
      explanation: "",
      rules: "",
    });
    setDialogOpen(true);
  };

  const handleSaveNewSetup = () => {
    addSetup({
      title: newSetupData.title,
      tags: newSetupData.tags.split(",").map((t) => t.trim()).filter(Boolean),
      explanation: newSetupData.explanation,
      rules: newSetupData.rules.split("\n").filter(Boolean),
      imageUrl: "",
      sampleModelUrl: "",
    });
    setDialogOpen(false);
  };

  if (selectedSetup) {
    return (
      <SetupDetailView
        setup={selectedSetup}
        onBack={() => setSelectedSetup(null)}
        onUpdate={(updated) => {
          updateSetup(updated);
          setSelectedSetup(updated);
        }}
      />
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight" data-testid="text-page-title">
          Models
        </h1>
        <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
          <span>交易记录</span>
          <span>/</span>
          <span className="flex items-center gap-1">
            <Target className="h-3.5 w-3.5" />
            Models
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="text-sm">
          <p className="font-medium text-primary">开仓步骤：</p>
          <p className="text-primary">先用大周期确认阶段</p>
          <p className="text-primary">然后用小周期找精确入场点</p>
        </div>

        <div className="text-sm">
          <p className="font-medium">市场只有四个阶段：</p>
          <ol className="ml-4 list-decimal text-muted-foreground">
            <li>上升趋势（顺势多）</li>
            <li>下降趋势（顺势空）</li>
            <li>盘整（不适合买卖，适合买底/卖顶）</li>
            <li>反转（趋势边缘）（注意可能变盘）</li>
          </ol>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-medium">
            <span className="text-muted-foreground">88</span>
            Setups
          </h2>
          <Button
            variant="default"
            size="sm"
            onClick={handleAddSetup}
            className="gap-1"
            data-testid="button-new-setup"
          >
            <Plus className="h-3.5 w-3.5" />
            新建
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          <Card
            className="flex h-40 cursor-pointer items-center justify-center hover-elevate"
            onClick={handleAddSetup}
            data-testid="card-new-setup"
          >
            <div className="text-center text-muted-foreground">
              <Plus className="mx-auto h-6 w-6" />
              <p className="mt-1 text-sm">新页面</p>
            </div>
          </Card>

          {setups.map((setup) => (
            <Card
              key={setup.id}
              className="h-40 cursor-pointer overflow-hidden hover-elevate"
              onClick={() => setSelectedSetup(setup)}
              data-testid={`card-setup-${setup.id}`}
            >
              {setup.imageUrl ? (
                <div className="h-24 overflow-hidden bg-muted">
                  <img
                    src={setup.imageUrl}
                    alt={setup.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-24 items-center justify-center bg-muted/50">
                  <ImageIcon className="h-8 w-8 text-muted-foreground/40" />
                </div>
              )}
              <CardContent className="p-2">
                <p className="truncate text-sm font-medium">{setup.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <ToggleBlock title="chatgpt 推荐短线步骤（每天照着做就行）" defaultOpen>
          <div className="space-y-1">
            <ToggleBlock title="开单步骤">
              <ol className="ml-4 list-decimal text-sm text-muted-foreground">
                <li>Check HTF trend direction</li>
                <li>Wait for pullback to key level</li>
                <li>Confirm with LTF structure break</li>
                <li>Enter with defined risk</li>
              </ol>
            </ToggleBlock>
            <ToggleBlock title="开单步骤（简洁）">
              <ol className="ml-4 list-decimal text-sm text-muted-foreground">
                <li>HTF bias</li>
                <li>LTF entry</li>
                <li>Execute</li>
              </ol>
            </ToggleBlock>
          </div>
        </ToggleBlock>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>New Setup</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={newSetupData.title}
                onChange={(e) =>
                  setNewSetupData({ ...newSetupData, title: e.target.value })
                }
                placeholder="e.g., Setup 4: Order Block"
                data-testid="input-setup-title"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags (comma-separated)</Label>
              <Input
                id="tags"
                value={newSetupData.tags}
                onChange={(e) =>
                  setNewSetupData({ ...newSetupData, tags: e.target.value })
                }
                placeholder="e.g., SMC, Liquidity"
                data-testid="input-setup-tags"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="explanation">Explanation</Label>
              <Textarea
                id="explanation"
                value={newSetupData.explanation}
                onChange={(e) =>
                  setNewSetupData({ ...newSetupData, explanation: e.target.value })
                }
                placeholder="Describe the setup..."
                className="min-h-[100px] resize-none"
                data-testid="input-setup-explanation"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rules">Rules (one per line)</Label>
              <Textarea
                id="rules"
                value={newSetupData.rules}
                onChange={(e) =>
                  setNewSetupData({ ...newSetupData, rules: e.target.value })
                }
                placeholder="Enter each rule on a new line..."
                className="min-h-[100px] resize-none"
                data-testid="input-setup-rules"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button onClick={handleSaveNewSetup} data-testid="button-save-setup">
              Create Setup
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
