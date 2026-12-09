import { Card, CardContent } from "./card";
import { cn } from "../lib/utils";

export function KpiCard({ label, value, delta, icon: Icon, accent, compact }: {
  label: string;
  value: string;
  delta?: number;
  icon?: React.ComponentType<{ className?: string }>;
  accent?: boolean;
  compact?: boolean;
}) {
  return (
    <Card
      className={cn(
        // One brand rule along the top, identical on every card: the four read as a set, and no
        // single number silently claims importance through a tint nobody explained.
        "relative overflow-hidden",
        compact && "py-2.5 [--card-spacing:--spacing(2.5)]"
      )}
      size={compact ? "sm" : "default"}
    >
      {/* The rule must be a child of the CARD, not of CardContent: CardContent is inset by the
          cards own padding, so an absolute top-0 there measured 10px below the cards top edge.
          As a direct child it sits flush, and overflow-hidden clips it to the corner radius. */}
      <span aria-hidden className="absolute inset-x-0 top-0 z-10 h-0.5 bg-brand" />
      <CardContent className={cn(compact ? "pt-0" : "pt-6")}>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
          {Icon && <Icon className={cn("text-muted-foreground", compact ? "h-3.5 w-3.5" : "h-4 w-4")} />}
        </div>
        <p
          className={cn(
            "font-heading font-semibold tracking-tight tabular-nums text-foreground",
            compact ? "mt-1 text-3xl" : "mt-2 dash-kpi"
          )}
        >
          {value}
        </p>
        {delta != null && (
          <p className={cn("mt-1 dash-meta tabular-nums", delta >= 0 ? "text-primary" : "text-red-500")}>
            {delta >= 0 ? "▲" : "▼"} {Math.abs(delta)}% vs previous period
          </p>
        )}
      </CardContent>
    </Card>
  );
}
