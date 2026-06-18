"use client";

import type { DemoSession } from "@/lib/types";
import { STAGE_LABELS, STAGE_COLORS } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface DemoCardProps {
  demo: DemoSession;
  onClick?: () => void;
  compact?: boolean;
}

export function DemoCard({ demo, onClick, compact }: DemoCardProps) {
  const stageColor = STAGE_COLORS[demo.currentStage];
  const isComplete = demo.currentStage === "COMPLETED";

  return (
    <Card
      className={cn(
        "p-5 cursor-pointer hover:ring-1 hover:ring-primary/30 transition-all",
        "elev-1 hover:elev-2",
        onClick && "interactive-lift"
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div
              className={cn(
                "w-2.5 h-2.5 rounded-full",
                isComplete ? "bg-green-500" : "bg-orange-500",
                !isComplete && "pulse-dot"
              )}
            />
            <h3 className="font-semibold text-base truncate">
              {demo.guestName}
            </h3>
          </div>
          <p className="text-sm text-muted-foreground truncate">
            {demo.guestPhone}
          </p>
          {!compact && (
            <p className="text-xs text-muted-foreground mt-1">
              Created {format(new Date(demo.createdAt), "MMM d, HH:mm")}
            </p>
          )}
        </div>

        <div className="flex flex-col items-end gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <div className={cn("w-2 h-2 rounded-full", stageColor)} />
            <span className="text-xs font-medium whitespace-nowrap">
              {STAGE_LABELS[demo.currentStage]}
            </span>
          </div>
          <Badge variant={isComplete ? "success" : "warning"}>
            {isComplete ? "Completed" : "Active"}
          </Badge>
        </div>
      </div>

      {demo.revenue && !compact && (
        <div className="mt-3 pt-3 border-t border-border/50">
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span>
              Revenue:{" "}
              <strong className="text-foreground">
                ₹{demo.revenue.total?.toLocaleString() || 0}
              </strong>
            </span>
            <span>
              Food:{" "}
              <strong className="text-foreground">
                ₹{demo.revenue.food?.toLocaleString() || 0}
              </strong>
            </span>
          </div>
        </div>
      )}
    </Card>
  );
}
