export type DemoStage =
  | "PRE_ARRIVAL"
  | "PROFILE_CREATION"
  | "SPECIAL_OCCASION"
  | "CAB_BOOKING"
  | "DIGITAL_CHECKIN"
  | "ROOM_READY"
  | "MAIN_MENU"
  | "LUNCH_UPSELL"
  | "HOUSEKEEPING"
  | "DINNER_UPSELL"
  | "CHECKOUT"
  | "COMPLETED";

export interface DemoSession {
  id: string;
  guestName: string;
  guestPhone: string;
  hotelGroupId?: string;
  hotelId?: string;
  branchId?: string;
  currentStage: DemoStage;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  profile?: DemoProfile;
  birthday?: DemoBirthday;
  cab?: DemoCab;
  checkIn?: DemoCheckIn;
  room?: DemoRoom;
  weatherOffer?: string;
  food?: DemoFood;
  housekeeping?: DemoHousekeeping;
  spa?: DemoSpa;
  dinner?: DemoDinner;
  checkout?: DemoCheckoutInfo;
  feedback?: DemoFeedback;
  revenue?: DemoRevenue;
}

export interface DemoProfile {
  purposeOfVisit?: string;
  specialOccasion?: string;
  specialOccasionDescription?: string;
  dietaryProfile?: string;
  allergies?: string;
  roomPreferences?: string;
}

export interface DemoBirthday {
  whoseBirthday?: string;
  date?: string;
  package?: string;
  packageRef?: string;
}

export interface DemoCab {
  booked?: boolean;
  terminal?: string;
  flightNumber?: string;
  arrivalTime?: string;
  reference?: string;
  revenue?: number;
}

export interface DemoCheckIn {
  completed?: boolean;
  aadhaarNumber?: string;
  roomView?: string;
}

export interface DemoRoom {
  assigned?: boolean;
  number?: string;
  checkInDate?: string;
  checkOutDate?: string;
}

export interface DemoFood {
  totalRevenue?: number;
  confirmedOrder?: Record<string, unknown>;
  pendingOrder?: Record<string, unknown>;
}

export interface DemoHousekeeping {
  requested?: boolean;
  item?: string;
}

export interface DemoSpa {
  booked?: boolean;
  treatment?: string;
  time?: string;
  price?: number;
  ref?: string;
}

export interface DemoDinner {
  time?: string;
  guests?: number;
  venue?: string;
  ref?: string;
}

export interface DemoCheckoutInfo {
  lateCheckout?: { approved?: boolean; until?: string };
}

export interface DemoFeedback {
  rating?: number;
  comment?: string;
}

export interface DemoRevenue {
  cab?: number;
  food?: number;
  booking?: number;
  total?: number;
}

export interface SuperAdminUser {
  id: string;
  name: string;
  email: string;
  accessLevel: string;
}

export interface LoginResponse {
  accessToken: string;
  user: SuperAdminUser;
}

export interface CreateDemoPayload {
  guestName: string;
  guestPhone: string;
  hotelName?: string;
  hotelGroupId?: string;
  hotelId?: string;
  branchId?: string;
  checkInDate?: string;
  checkOutDate?: string;
  roomNumber?: string;
}

export const STAGE_LABELS: Record<DemoStage, string> = {
  PRE_ARRIVAL: "Pre-Arrival",
  PROFILE_CREATION: "Profile Creation",
  SPECIAL_OCCASION: "Special Occasion",
  CAB_BOOKING: "Cab Booking",
  DIGITAL_CHECKIN: "Digital Check-in",
  ROOM_READY: "Room Ready",
  MAIN_MENU: "Main Menu",
  LUNCH_UPSELL: "Lunch Upsell",
  HOUSEKEEPING: "Housekeeping",
  DINNER_UPSELL: "Dinner Upsell",
  CHECKOUT: "Checkout",
  COMPLETED: "Completed",
};

export const STAGE_ORDER: DemoStage[] = [
  "PRE_ARRIVAL",
  "PROFILE_CREATION",
  "SPECIAL_OCCASION",
  "CAB_BOOKING",
  "DIGITAL_CHECKIN",
  "ROOM_READY",
  "MAIN_MENU",
  "LUNCH_UPSELL",
  "HOUSEKEEPING",
  "DINNER_UPSELL",
  "CHECKOUT",
  "COMPLETED",
];

export const STAGE_COLORS: Record<DemoStage, string> = {
  PRE_ARRIVAL: "bg-blue-500",
  PROFILE_CREATION: "bg-violet-500",
  SPECIAL_OCCASION: "bg-pink-500",
  CAB_BOOKING: "bg-amber-500",
  DIGITAL_CHECKIN: "bg-teal-500",
  ROOM_READY: "bg-emerald-500",
  MAIN_MENU: "bg-orange-500",
  LUNCH_UPSELL: "bg-yellow-500",
  HOUSEKEEPING: "bg-cyan-500",
  DINNER_UPSELL: "bg-rose-500",
  CHECKOUT: "bg-purple-500",
  COMPLETED: "bg-green-600",
};
