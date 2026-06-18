"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { startDemo } from "@/lib/api/demo";
import { toast } from "sonner";

interface DemoCreateDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: (id: string) => void;
}

export function DemoCreateDrawer({
  open,
  onOpenChange,
  onCreated,
}: DemoCreateDrawerProps) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    guestName: "",
    guestPhone: "",
    hotelName: "azure-delhi",
    hotelGroupId: "9d024753-9eae-4303-854e-4435dad07da5",
    hotelId: "38f8350f-3bfe-47a8-ad56-a7decf54985c",
    branchId: "ed8cdcce-222f-4049-b97e-a4e49349f406",
    roomNumber: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.guestName || !form.guestPhone) {
      toast.error("Guest name and phone are required");
      return;
    }
    setLoading(true);
    try {
      const demo = await startDemo({
        guestName: form.guestName,
        guestPhone: form.guestPhone,
        hotelName: form.hotelName || undefined,
        hotelGroupId: form.hotelGroupId || undefined,
        hotelId: form.hotelId || undefined,
        branchId: form.branchId || undefined,
        roomNumber: form.roomNumber || undefined,
      });
      toast.success(`Demo session started for ${demo.guestName}`);
      onCreated(demo.id);
      onOpenChange(false);
      setForm({ guestName: "", guestPhone: "", hotelName: "", hotelGroupId: "", hotelId: "", branchId: "", roomNumber: "" });
    } catch {
      toast.error("Failed to start demo session");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[480px] sm:max-w-md p-0 flex flex-col h-full">
        <div className="p-6 border-b">
          <SheetHeader>
            <SheetTitle>New Demo Session</SheetTitle>
            <SheetDescription>
              Start a new interactive guest demo journey
            </SheetDescription>
          </SheetHeader>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto p-6 space-y-5"
        >
          <div className="space-y-2">
            <Label htmlFor="guestName">Guest Name *</Label>
            <Input
              id="guestName"
              placeholder="e.g. Rahul Sharma"
              value={form.guestName}
              onChange={(e) => handleChange("guestName", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="guestPhone">Phone Number *</Label>
            <Input
              id="guestPhone"
              placeholder="e.g. 919876543210"
              value={form.guestPhone}
              onChange={(e) => handleChange("guestPhone", e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Include country code (e.g., 91 for India)
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="hotelName">Hotel Name</Label>
            <Input
              id="hotelName"
              placeholder="e.g. Azure Stay Delhi"
              value={form.hotelName}
              onChange={(e) => handleChange("hotelName", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="hotelGroupId">Hotel Group ID</Label>
            <Input
              id="hotelGroupId"
              placeholder="e.g. 9d024753-..."
              value={form.hotelGroupId}
              onChange={(e) => handleChange("hotelGroupId", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="hotelId">Hotel ID</Label>
            <Input
              id="hotelId"
              placeholder="e.g. 38f8350f-..."
              value={form.hotelId}
              onChange={(e) => handleChange("hotelId", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="branchId">Branch ID</Label>
            <Input
              id="branchId"
              placeholder="e.g. ed8cdcce-..."
              value={form.branchId}
              onChange={(e) => handleChange("branchId", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="roomNumber">Room Number</Label>
            <Input
              id="roomNumber"
              placeholder="e.g. 1204"
              value={form.roomNumber}
              onChange={(e) => handleChange("roomNumber", e.target.value)}
            />
          </div>
        </form>

        <div className="p-6 border-t flex items-center justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="submit" onClick={handleSubmit} disabled={loading}>
            {loading ? "Starting..." : "Start Demo Session"}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
