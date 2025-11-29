import { useState } from "react";
import { BookOpen, Plus, Pencil, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useReflections, type ReflectionEntry } from "@/lib/reflectionStore";

export default function ReflectionPage() {
  const { reflections, addReflection, updateReflection, deleteReflection } = useReflections();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<ReflectionEntry | null>(null);
  const [formData, setFormData] = useState({ date: "", content: "" });

  const handleAdd = () => {
    setEditingEntry(null);
    setFormData({
      date: new Date().toISOString().split("T")[0],
      content: "",
    });
    setDialogOpen(true);
  };

  const handleEdit = (entry: ReflectionEntry) => {
    setEditingEntry(entry);
    setFormData({
      date: entry.date,
      content: entry.content,
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editingEntry) {
      updateReflection({
        ...editingEntry,
        ...formData,
      });
    } else {
      addReflection(formData);
    }
    setDialogOpen(false);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight" data-testid="text-page-title">
            交易自我思考
          </h1>
          <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <span>交易记录</span>
            <span>/</span>
            <span className="flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5" />
              交易自我思考
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-lg border bg-card">
        <div className="flex items-center justify-between border-b p-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Items</span>
          </div>
          <Button
            variant="default"
            size="sm"
            onClick={handleAdd}
            className="gap-1"
            data-testid="button-new-reflection"
          >
            <Plus className="h-3.5 w-3.5" />
            新建
          </Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[140px]">Date</TableHead>
              <TableHead>Self Review</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reflections.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center text-muted-foreground">
                  No reflections yet. Add your first reflection to get started.
                </TableCell>
              </TableRow>
            ) : (
              reflections.map((entry) => (
                <TableRow
                  key={entry.id}
                  className="hover-elevate cursor-pointer"
                  onClick={() => handleEdit(entry)}
                  data-testid={`row-reflection-${entry.id}`}
                >
                  <TableCell className="font-mono text-sm text-muted-foreground">
                    {formatDate(entry.date)}
                  </TableCell>
                  <TableCell className="max-w-[600px]">
                    <p className="line-clamp-2 text-sm">{entry.content}</p>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          data-testid={`button-menu-${entry.id}`}
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEdit(entry);
                          }}
                        >
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteReflection(entry.id);
                          }}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle data-testid="text-dialog-title">
              {editingEntry ? "Edit Reflection" : "New Reflection"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                data-testid="input-date"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Self Review</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Write your trading reflection..."
                className="min-h-[200px] resize-none"
                data-testid="input-content"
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
            <Button onClick={handleSave} data-testid="button-save">
              {editingEntry ? "Save Changes" : "Add Reflection"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
