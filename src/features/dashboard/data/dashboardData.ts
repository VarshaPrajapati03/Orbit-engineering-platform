import { Users, BookOpenCheck, Target, Award } from "lucide-react";

import type { StatCardData } from "../types/dashboard.types";

import type { ActivityData } from "../types/dashboard.types";

import type { SessionData } from "../types/dashboard.types";

export const dashboardStats: StatCardData[] = [
  {
    title: "Total Learners",
    value: "248",
    change: "+12.5%",
    description: "vs. last month",
    icon: Users,
  },
  {
    title: "Active Learning Paths",
    value: "36",
    change: "+8.2%",
    description: "vs. last month",
    icon: BookOpenCheck,
  },
  {
    title: "Completion Rate",
    value: "78.5%",
    change: "+5.4%",
    description: "vs. last month",
    icon: Target,
  },
  {
    title: "Avg. Assessment Score",
    value: "86.2%",
    change: "+3.8%",
    description: "vs. last month",
    icon: Award,
  },
];

export const activities: ActivityData[] = [
  {
    id: 1,
    name: "Alex Morgan",
    initials: "AM",
    activity: "Completed a learning path",
    detail: "Advanced React Development",
    time: "10 minutes ago",
    status: "Completed",
    color: "bg-violet-100 text-violet-700",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    initials: "SJ",
    activity: "Submitted an assessment",
    detail: "JavaScript Fundamentals",
    time: "35 minutes ago",
    status: "Submitted",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 3,
    name: "David Wilson",
    initials: "DW",
    activity: "Started a learning path",
    detail: "Node.js Backend Development",
    time: "1 hour ago",
    status: "In Progress",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    id: 4,
    name: "Emily Davis",
    initials: "ED",
    activity: "Completed an assessment",
    detail: "SQL & Database Management",
    time: "2 hours ago",
    status: "Completed",
    color: "bg-amber-100 text-amber-700",
  },
];

export const upcomingSessions: SessionData[] = [
  {
    id: 1,
    title: "Advanced React Patterns",
    category: "Frontend Development",
    date: "Dec 16, 2026",
    time: "10:00 AM – 11:30 AM",
    facilitator: "Alex Morgan",
    participants: 18,
    type: "Live Workshop",
  },
  {
    id: 2,
    title: "Node.js & API Development",
    category: "Backend Development",
    date: "Dec 17, 2026",
    time: "02:00 PM – 03:30 PM",
    facilitator: "Sarah Johnson",
    participants: 24,
    type: "Virtual Session",
  },
  {
    id: 3,
    title: "SQL Performance Optimization",
    category: "Database Engineering",
    date: "Dec 19, 2026",
    time: "11:00 AM – 12:00 PM",
    facilitator: "David Wilson",
    participants: 15,
    type: "Virtual Session",
  },
];
