import { ClipboardCheck } from "lucide-react";
import type { Checklist } from "@/data/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";

interface ChecklistBlockProps {
  checklist: Checklist;
  checked: Record<string, boolean>;
  onToggleCheck: (id: string, value: boolean) => void;
}

export function ChecklistBlock({ checklist, checked, onToggleCheck }: ChecklistBlockProps) {
  const total = checklist.items.length;
  const done = checklist.items.filter((i) => checked[i.id]).length;
  const pct = total ? (done / total) * 100 : 0;

  return (
    <div className="mt-4 rounded-md border border-border bg-muted/40 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-4 w-4 text-primary" />
          <span className="text-sm font-bold">{checklist.label}</span>
        </div>
        <span className="text-xs font-semibold text-muted-foreground">
          {done}/{total}
        </span>
      </div>
      <Progress value={pct} className="mb-3" />
      <div className="space-y-2.5">
        {checklist.items.map((item) => (
          <Checkbox
            key={item.id}
            id={item.id}
            checked={Boolean(checked[item.id])}
            onCheckedChange={(v) => onToggleCheck(item.id, v)}
            label={item.text}
          />
        ))}
      </div>
      {done === total && total > 0 && (
        <p className="mt-3 text-xs font-semibold text-primary">
          ✓ Checklist concluído — progresso salvo neste navegador.
        </p>
      )}
    </div>
  );
}