"use client";

import type { DemoSession } from "@/lib/types";
import { STAGE_LABELS, STAGE_COLORS } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  User,
  Cake,
  Car,
  ClipboardCheck,
  DoorOpen,
  Utensils,
  PaintBucket,
  Sparkles,
  Moon,
  LogOut,
  MessageSquare,
} from "lucide-react";
import { format } from "date-fns";

interface DemoStageViewerProps {
  demo: DemoSession;
}

interface SectionProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  accent?: string;
  empty?: boolean;
}

function Section({ icon, title, children, accent, empty }: SectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "p-1.5 rounded-lg",
            accent || "bg-gray-100 text-gray-600"
          )}
        >
          {icon}
        </span>
        <h4 className="font-medium text-sm">{title}</h4>
      </div>
      {empty ? (
        <p className="text-sm text-muted-foreground pl-9">Not completed yet</p>
      ) : (
        <div className="pl-9 space-y-1.5">{children}</div>
      )}
    </div>
  );
}

function Field({ label, value }: { label: string; value?: string | number | null }) {
  if (!value && value !== 0) return null;
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-right">{String(value)}</span>
    </div>
  );
}

export function DemoStageViewer({ demo }: DemoStageViewerProps) {
  const stageColor = STAGE_COLORS[demo.currentStage];
  const isComplete = demo.currentStage === "COMPLETED";

  return (
    <div className="space-y-5">
      <Card className="p-5">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <div className={cn("w-3 h-3 rounded-full", stageColor)} />
            <h3 className="font-semibold">Current Stage</h3>
          </div>
          <Badge variant={isComplete ? "success" : "warning"}>
            {isComplete ? "Completed" : "Active"}
          </Badge>
        </div>
        <p className="text-2xl font-bold mt-1">
          {STAGE_LABELS[demo.currentStage]}
        </p>
      </Card>

      <Card className="p-5 space-y-5">
        <h3 className="font-semibold flex items-center gap-2">
          <User className="w-4 h-4 text-orange-500" />
          Guest Profile
        </h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <span className="text-muted-foreground">Name</span>
            <p className="font-medium">{demo.guestName}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Phone</span>
            <p className="font-medium">{demo.guestPhone}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Created</span>
            <p className="font-medium">
              {demo.createdAt
                ? format(new Date(demo.createdAt), "MMM d, HH:mm")
                : "—"}
            </p>
          </div>
          <div>
            <span className="text-muted-foreground">Last Updated</span>
            <p className="font-medium">
              {demo.updatedAt
                ? format(new Date(demo.updatedAt), "MMM d, HH:mm")
                : "—"}
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-5 space-y-5">
        <Section
          icon={<ClipboardCheck className="w-4 h-4" />}
          title="Journey Details"
          accent="bg-violet-100 text-violet-600"
          empty={!demo.profile?.purposeOfVisit}
        >
          <Field label="Purpose" value={demo.profile?.purposeOfVisit} />
          <Field label="Dietary" value={demo.profile?.dietaryProfile} />
          <Field label="Allergies" value={demo.profile?.allergies} />
          <Field label="Room Preference" value={demo.profile?.roomPreferences} />
        </Section>

        <Separator />

        <Section
          icon={<Cake className="w-4 h-4" />}
          title="Special Occasion"
          accent="bg-pink-100 text-pink-600"
          empty={!demo.profile?.specialOccasion}
        >
          <Field label="Occasion" value={demo.profile?.specialOccasion} />
          <Field
            label="Description"
            value={demo.profile?.specialOccasionDescription}
          />
          {demo.birthday && (
            <>
              <Field label="Whose Birthday" value={demo.birthday.whoseBirthday} />
              <Field label="Date" value={demo.birthday.date} />
              <Field label="Package" value={demo.birthday.package} />
              <Field label="Reference" value={demo.birthday.packageRef} />
            </>
          )}
        </Section>

        <Separator />

        <Section
          icon={<Car className="w-4 h-4" />}
          title="Cab Booking"
          accent="bg-amber-100 text-amber-600"
          empty={!demo.cab?.booked}
        >
          <Field label="Status" value={demo.cab?.booked ? "Booked" : "Not booked"} />
          <Field label="Terminal" value={demo.cab?.terminal} />
          <Field label="Flight" value={demo.cab?.flightNumber} />
          <Field label="Arrival" value={demo.cab?.arrivalTime} />
          <Field label="Reference" value={demo.cab?.reference} />
          {demo.cab?.revenue ? (
            <Field label="Revenue" value={`₹${demo.cab.revenue}`} />
          ) : null}
        </Section>

        <Separator />

        <Section
          icon={<DoorOpen className="w-4 h-4" />}
          title="Digital Check-in"
          accent="bg-teal-100 text-teal-600"
          empty={!demo.checkIn?.completed}
        >
          <Field
            label="Status"
            value={demo.checkIn?.completed ? "Completed" : "Pending"}
          />
          <Field label="Aadhaar" value={demo.checkIn?.aadhaarNumber} />
          <Field label="Room View" value={demo.checkIn?.roomView} />
          {demo.room && (
            <>
              <Field label="Room Number" value={demo.room.number} />
              <Field label="Check-in" value={demo.room.checkInDate} />
              <Field label="Check-out" value={demo.room.checkOutDate} />
            </>
          )}
        </Section>

        <Separator />

        <Section
          icon={<Utensils className="w-4 h-4" />}
          title="Food & Dining"
          accent="bg-orange-100 text-orange-600"
          empty={!demo.food?.totalRevenue}
        >
          {demo.food?.confirmedOrder && (
            <div className="text-sm">
              <span className="text-muted-foreground">Order placed</span>
            </div>
          )}
          {demo.food?.totalRevenue ? (
            <Field label="Food Revenue" value={`₹${demo.food.totalRevenue}`} />
          ) : null}
        </Section>

        <Separator />

        <Section
          icon={<PaintBucket className="w-4 h-4" />}
          title="Housekeeping"
          accent="bg-cyan-100 text-cyan-600"
          empty={!demo.housekeeping?.requested}
        >
          <Field
            label="Status"
            value={demo.housekeeping?.requested ? "Requested" : "Not requested"}
          />
          <Field label="Item" value={demo.housekeeping?.item} />
        </Section>

        <Separator />

        <Section
          icon={<Sparkles className="w-4 h-4" />}
          title="Spa"
          accent="bg-rose-100 text-rose-600"
          empty={!demo.spa?.booked}
        >
          <Field label="Status" value={demo.spa?.booked ? "Booked" : "Not booked"} />
          <Field label="Treatment" value={demo.spa?.treatment} />
          <Field label="Time" value={demo.spa?.time} />
          {demo.spa?.price ? (
            <Field label="Price" value={`₹${demo.spa.price}`} />
          ) : null}
        </Section>

        <Separator />

        <Section
          icon={<Moon className="w-4 h-4" />}
          title="Dinner"
          accent="bg-indigo-100 text-indigo-600"
          empty={!demo.dinner?.time}
        >
          <Field label="Time" value={demo.dinner?.time} />
          <Field label="Guests" value={demo.dinner?.guests} />
          <Field label="Venue" value={demo.dinner?.venue} />
        </Section>

        <Separator />

        <Section
          icon={<LogOut className="w-4 h-4" />}
          title="Checkout"
          accent="bg-purple-100 text-purple-600"
          empty={demo.currentStage !== "CHECKOUT" && demo.currentStage !== "COMPLETED"}
        >
          {demo.checkout?.lateCheckout && (
            <Field
              label="Late Checkout"
              value={
                demo.checkout.lateCheckout.approved
                  ? `Approved until ${demo.checkout.lateCheckout.until}`
                  : "Not approved"
              }
            />
          )}
        </Section>

        <Separator />

        <Section
          icon={<MessageSquare className="w-4 h-4" />}
          title="Feedback"
          accent="bg-emerald-100 text-emerald-600"
          empty={!demo.feedback?.rating}
        >
          {demo.feedback?.rating ? (
            <Field label="Rating" value={`${demo.feedback.rating}/5`} />
          ) : null}
          <Field label="Comment" value={demo.feedback?.comment} />
        </Section>
      </Card>

      {demo.revenue && (
        <Card className="p-5">
          <h3 className="font-semibold mb-3">Revenue Summary</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center p-3 rounded-xl bg-blue-50">
              <p className="text-xs text-muted-foreground">Cab</p>
              <p className="text-lg font-bold">
                ₹{demo.revenue.cab?.toLocaleString() || 0}
              </p>
            </div>
            <div className="text-center p-3 rounded-xl bg-orange-50">
              <p className="text-xs text-muted-foreground">Food</p>
              <p className="text-lg font-bold">
                ₹{demo.revenue.food?.toLocaleString() || 0}
              </p>
            </div>
            <div className="text-center p-3 rounded-xl bg-violet-50">
              <p className="text-xs text-muted-foreground">Booking</p>
              <p className="text-lg font-bold">
                ₹{demo.revenue.booking?.toLocaleString() || 0}
              </p>
            </div>
            <div className="text-center p-3 rounded-xl bg-green-50">
              <p className="text-xs text-muted-foreground">Total</p>
              <p className="text-lg font-bold">
                ₹{demo.revenue.total?.toLocaleString() || 0}
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
