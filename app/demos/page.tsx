"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { DemoCard } from "@/components/super-admin/demo-card";
import { DemoCreateDrawer } from "@/components/super-admin/demo-create-drawer";
import { listDemos } from "@/lib/api/demo";
import { useDemoSocket } from "@/hooks/use-demo-socket";
import type { DemoSession } from "@/lib/types";
import {
  Plus,
  Search,
  Wifi,
  WifiOff,
  Boxes,
  RefreshCw,
  LogOut,
  User,
  Hotel,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function DemosPage() {
  const router = useRouter();
  const { user, hotelId, isAuthenticated, isLoading: authLoading, logoutAction, setHotelId } = useAuth();
  const [demos, setDemos] = useState<DemoSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [createOpen, setCreateOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const { connected, subscribe } = useDemoSocket();

  const fetchDemos = useCallback(async (silent?: boolean) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);
    try {
      const data = await listDemos();
      setDemos(Array.isArray(data) ? data : []);
    } catch {
      if (!silent) setDemos([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }
    fetchDemos();
  }, [authLoading, isAuthenticated, router, fetchDemos]);

  useEffect(() => {
    if (!subscribe) return;
    const unsub = subscribe("demo:list-updated", () => {
      fetchDemos(true);
    });
    return () => unsub();
  }, [subscribe, fetchDemos]);

  const filtered = demos.filter((d) => {
    if (filter === "active" && d.currentStage === "COMPLETED") return false;
    if (filter === "completed" && d.currentStage !== "COMPLETED") return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        d.guestName.toLowerCase().includes(q) ||
        d.guestPhone.includes(q)
      );
    }
    return true;
  });

  const stats = {
    total: demos.length,
    active: demos.filter((d) => d.currentStage !== "COMPLETED").length,
    completed: demos.filter((d) => d.currentStage === "COMPLETED").length,
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center app-canvas">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen app-canvas">
      <div className="sticky top-0 z-10 glass border-b">
        <div className="p-4 lg:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-sm">Q</span>
              </div>
              <div>
                <h1 className="text-lg font-bold">Demo Sessions</h1>
                <p className="text-xs text-muted-foreground">
                  Monitor guest demo journeys in real time
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2">
                <Hotel className="w-4 h-4 text-muted-foreground" />
                <input
                  className="w-28 h-8 px-2 rounded-lg border border-input bg-background text-xs font-mono focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Hotel ID"
                  value={hotelId || ""}
                  onChange={(e) => setHotelId(e.target.value)}
                  title="Set x-hotelId header for all requests"
                />
              </div>

              <div className="hidden sm:flex items-center gap-1.5 text-xs">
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

              <Button
                variant="outline"
                size="sm"
                onClick={() => fetchDemos(true)}
                disabled={refreshing}
              >
                <RefreshCw className={cn("w-4 h-4 mr-1", refreshing && "animate-spin")} />
                Refresh
              </Button>

              <Button size="sm" onClick={() => setCreateOpen(true)}>
                <Plus className="w-4 h-4 mr-1" />
                New Demo
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  logoutAction();
                  router.push("/login");
                }}
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or phone..."
                className="pl-9 h-9 text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="flex gap-1">
              {(["all", "active", "completed"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
                    filter === f
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                  <span className="ml-1 opacity-70">
                    ({f === "all" ? stats.total : f === "active" ? stats.active : stats.completed})
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 lg:p-6">
        {user && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4 fade-in">
            <User className="w-3 h-3" />
            <span>{user.name}</span>
            <span className="text-gray-300">|</span>
            <span className="capitalize">{user.accessLevel.toLowerCase()}</span>
            {hotelId && (
              <>
                <span className="text-gray-300">|</span>
                <Hotel className="w-3 h-3" />
                <span className="font-mono">{hotelId}</span>
              </>
            )}
          </div>
        )}

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-2xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 fade-in">
            <Boxes className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
            <h2 className="text-lg font-semibold">
              {search
                ? "No matching demos"
                : "No demo sessions yet"}
            </h2>
            <p className="text-sm text-muted-foreground mt-1 mb-4">
              {search
                ? "Try a different search term"
                : "Start a new demo to begin monitoring"}
            </p>
            {!search && (
              <Button onClick={() => setCreateOpen(true)}>
                <Plus className="w-4 h-4 mr-1" />
                Create First Demo
              </Button>
            )}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 fade-in-up stagger">
            {filtered.map((demo) => (
              <DemoCard
                key={demo.id}
                demo={demo}
                onClick={() => router.push(`/demos/${demo.id}`)}
              />
            ))}
          </div>
        )}
      </div>

      <DemoCreateDrawer
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreated={(id) => router.push(`/demos/${id}`)}
      />
    </div>
  );
}
