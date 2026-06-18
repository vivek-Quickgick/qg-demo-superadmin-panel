"use client";

import type { DemoStage } from "@/lib/types";
import { STAGE_LABELS, STAGE_ORDER } from "@/lib/types";
import { cn } from "@/lib/utils";

interface DemoStageTimelineProps {
  currentStage: DemoStage;
}

export function DemoStageTimeline({ currentStage }: DemoStageTimelineProps) {
  const currentIndex = STAGE_ORDER.indexOf(currentStage);

  return (
    <div className="w-full overflow-x-auto pb-2">
      <div className="flex items-center gap-0 min-w-[700px]">
        {STAGE_ORDER.map((stage, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;
          const isPending = index > currentIndex;

          return (
            <div key={stage} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all duration-500",
                    isCompleted &&
                      "bg-green-500 text-white shadow-sm shadow-green-200",
                    isCurrent &&
                      "bg-orange-500 text-white shadow-sm shadow-orange-200 ring-4 ring-orange-100 scale-110",
                    isPending && "bg-gray-100 text-gray-400 border border-gray-200"
                  )}
                >
                  {isCompleted ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </div>
                <span
                  className={cn(
                    "text-[10px] font-medium whitespace-nowrap transition-colors",
                    isCurrent && "text-orange-600 font-semibold",
                    isCompleted && "text-green-600",
                    isPending && "text-gray-400"
                  )}
                >
                  {STAGE_LABELS[stage]}
                </span>
              </div>

              {index < STAGE_ORDER.length - 1 && (
                <div
                  className={cn(
                    "flex-1 h-0.5 mx-1.5 mt-[-18px] transition-colors duration-500",
                    isCompleted ? "bg-green-400" : "bg-gray-200"
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
