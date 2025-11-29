import { Image } from "lucide-react";
import { GalleryView } from "@/components/GalleryView";
import { useTrades } from "@/lib/tradesStore";

export default function GalleryPage() {
  const { trades } = useTrades();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-chart-3/10">
          <Image className="h-5 w-5 text-chart-3" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight" data-testid="text-page-title">
            Gallery
          </h1>
          <p className="text-sm text-muted-foreground">Browse your trade charts</p>
        </div>
      </div>

      <GalleryView trades={trades} />
    </div>
  );
}
