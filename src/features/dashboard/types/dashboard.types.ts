import type { LucideIcon } from "lucide-react";

export type StatCardData = {
  title: string;
  value: string;
  change: string;
  description: string;
  icon: LucideIcon;
};

export type ActivityStatus = "Completed" | "In Progress" | "Submitted";

export type ActivityData = {
  id: number;
  name: string;
  initials: string;
  activity: string;
  detail: string;
  time: string;
  status: ActivityStatus;
  color: string;
};

export type SessionType = "Live Workshop" | "Virtual Session";

export type SessionData = {
  id: number;
  title: string;
  category: string;
  date: string;
  time: string;
  facilitator: string;
  participants: number;
  type: SessionType;
};
