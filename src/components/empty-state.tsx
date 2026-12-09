import { Button } from "./button";
import { cn } from "../lib/utils";

export function EmptyState({ title, message, actionLabel, onAction, compact }: {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  compact?: boolean;
}) {
  return (
    <div className={cn(
      "flex flex-col items-center justify-center rounded-xl border border-dashed border-border text-center",
      compact ? "p-6" : "p-10"
    )}>
      <p className="dash-section-title">{title}</p>
      <p className="mt-1.5 max-w-sm dash-section-lead">{message}</p>
      {actionLabel && onAction && (
        <Button className="mt-3" size="sm" onClick={onAction}>{actionLabel}</Button>
      )}
    </div>
  );
}
