// Followup type definitions
// Based on init-plan.json followups module

export interface Followup {
  id: string;
  customer: string; // customer ID
  lead?: string; // lead ID (optional)
  type: FollowupType;
  date: string; // YYYY-MM-DD
  content: string;
  attendees?: string;
  nextFollowup?: string; // YYYY-MM-DD
  status: FollowupStatus;
  owner: string;
  createdAt: string; // ISO datetime
  updatedAt: string; // ISO datetime
}

export type FollowupType = "phone" | "visit" | "online" | "email" | "other";

export type FollowupStatus = "pending" | "following" | "completed" | "cancelled";
