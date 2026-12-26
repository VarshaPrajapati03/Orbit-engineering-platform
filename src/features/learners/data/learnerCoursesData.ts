import type { LearnerCourse } from "../types/learner-course.types";

export const learnerCourses: LearnerCourse[] = [
  // Alex Morgan
  {
    id: "CRS-101",
    learnerId: "LRN-1001",
    title: "Advanced React Development",
    category: "Frontend Development",
    progress: 100,
    status: "Completed",
    duration: "6 weeks",
  },
  {
    id: "CRS-102",
    learnerId: "LRN-1001",
    title: "JavaScript Design Patterns",
    category: "JavaScript",
    progress: 70,
    status: "In Progress",
    duration: "4 weeks",
  },
  {
    id: "CRS-103",
    learnerId: "LRN-1001",
    title: "Frontend Performance Optimization",
    category: "Frontend Development",
    progress: 0,
    status: "Not Started",
    duration: "3 weeks",
  },

  // Sarah Johnson
  {
    id: "CRS-104",
    learnerId: "LRN-1002",
    title: "Node.js API Development",
    category: "Backend Development",
    progress: 100,
    status: "Completed",
    duration: "5 weeks",
  },
  {
    id: "CRS-105",
    learnerId: "LRN-1002",
    title: "Database Design with PostgreSQL",
    category: "Database",
    progress: 60,
    status: "In Progress",
    duration: "4 weeks",
  },

  // David Wilson
  {
    id: "CRS-106",
    learnerId: "LRN-1003",
    title: "Python for Data Analysis",
    category: "Data Analytics",
    progress: 35,
    status: "In Progress",
    duration: "6 weeks",
  },
  {
    id: "CRS-107",
    learnerId: "LRN-1003",
    title: "SQL Fundamentals",
    category: "Database",
    progress: 0,
    status: "Not Started",
    duration: "3 weeks",
  },

  // Emily Davis
  {
    id: "CRS-108",
    learnerId: "LRN-1004",
    title: "Full Stack Development",
    category: "Full Stack",
    progress: 100,
    status: "Completed",
    duration: "8 weeks",
  },
  {
    id: "CRS-109",
    learnerId: "LRN-1004",
    title: "React Advanced Patterns",
    category: "Frontend Development",
    progress: 100,
    status: "Completed",
    duration: "5 weeks",
  },

  // Michael Brown
  {
    id: "CRS-110",
    learnerId: "LRN-1005",
    title: "Product Analytics",
    category: "Product Management",
    progress: 64,
    status: "In Progress",
    duration: "4 weeks",
  },

  // Olivia Martinez
  {
    id: "CRS-111",
    learnerId: "LRN-1006",
    title: "Data Engineering with Python",
    category: "Data Engineering",
    progress: 28,
    status: "In Progress",
    duration: "6 weeks",
  },

  // James Anderson
  {
    id: "CRS-112",
    learnerId: "LRN-1007",
    title: "Advanced JavaScript",
    category: "JavaScript",
    progress: 91,
    status: "In Progress",
    duration: "4 weeks",
  },

  // Sophia Taylor
  {
    id: "CRS-113",
    learnerId: "LRN-1008",
    title: "UX Research and Design",
    category: "Design",
    progress: 100,
    status: "Completed",
    duration: "5 weeks",
  },
];
