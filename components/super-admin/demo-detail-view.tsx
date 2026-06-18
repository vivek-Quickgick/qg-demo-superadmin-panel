"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { DemoStageTimeline } from "@/components/super-admin/demo-timeline";
import { DemoStageViewer } from "@/components/super-admin/demo-stage-viewer";
import { getDemo, sendWelcome } from "@/lib/api/demo";
import { useDemoSocket } from "@/hooks/use-demo-socket";
import type { DemoSession } from "@/lib/types";
import { ArrowLeft, Wifi, WifiOff, RefreshCw, Send } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface DemoDetailViewProps {
  demoId: string;
}

export function DemoDetailView({ demoId }: DemoDetailViewProps) {
  const router = useRouter();
  const [demo, setDemo] = useState<DemoSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [sending, setSending] = useState(false);
  const { connected, subscribe } = useDemoSocket();

  const fetchDemo = useCallback(async (silent?: boolean) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);
    try {
      const data = await getDemo(demoId);
      setDemo(data);
    } catch {
      if (!silent) {
        setDemo(null);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [demoId]);

  useEffect(() => {
    fetchDemo();
  }, [fetchDemo]);

  const handleSendWelcome = async () => {
    setSending(true);
    try {
      await sendWelcome(demoId);
      toast.success("Welcome message sent!");
      fetchDemo(true);
    } catch {
      toast.error("Failed to send welcome message");
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    if (!subscribe) return;
    const unsub = subscribe("demo:updated", (data: unknown) => {
      const updated = data as DemoSession;
      if (updated.id === demoId) {
        setDemo(updated);
      }
    });
    return () => unsub();
  }, [subscribe, demoId]);

  if (loading) {
    return (
      <div className="p-6 lg:p-8 space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!demo) {
    return (
      <div className="p-6 lg:p-8">
        <div className="text-center py-20">
          <h2 className="text-xl font-semibold">Demo session not found</h2>
          <p className="text-muted-foreground mt-1">
            This session may have been removed.
          </p>
          <Button className="mt-4" onClick={() => router.push("/demos")}>
            Back to Demos
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen app-canvas">
      <div className="sticky top-0 z-10 glass border-b">
        <div className="p-4 lg:p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => router.push("/demos")}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-lg font-bold">{demo.guestName}</h1>
                <p className="text-sm text-muted-foreground">
                  {demo.guestPhone}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs">
                {connected ? (
                  <span className="flex items-center gap-1 text-green-600">
                    <Wifi className="w-3 h-3" />
                    Live
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-amber-600">
                    <WifiOff className="w-3 h-3" />
                    Offline
                  </span>
                )}
              </div>

              {demo.currentStage === "PRE_ARRIVAL" && (
                <Button
                  size="sm"
                  onClick={handleSendWelcome}
                  disabled={sending}
                >
                  <Send className={cn("w-4 h-4 mr-1", sending && "animate-pulse")} />
                  {sending ? "Sending..." : "Send Welcome"}
                </Button>
              )}

              <Button
                variant="outline"
                size="sm"
                onClick={() => fetchDemo(true)}
                disabled={refreshing}
              >
                <RefreshCw
                  className={cn(
                    "w-4 h-4 mr-1",
                    refreshing && "animate-spin"
                  )}
                />
                Refresh
              </Button>

              <Badge
                variant={
                  demo.currentStage === "COMPLETED" ? "success" : "warning"
                }
              >
                {demo.currentStage === "COMPLETED" ? "Completed" : "Active"}
              </Badge>
            </div>
          </div>

          <DemoStageTimeline currentStage={demo.currentStage} />
        </div>
      </div>

      <div className="p-4 lg:p-6 max-w-4xl mx-auto fade-in-up">
        <DemoStageViewer demo={demo} />
      </div>
    </div>
  );
}
