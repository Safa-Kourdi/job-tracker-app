import type { ApplicationInput } from "../../types/application";

const day = (offset: number) =>
  new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10);

export const DEMO_ITEMS: (ApplicationInput & { daysAgo: number })[] = [
  {
    company: "Google",
    position: "Frontend Developer",
    status: "applied",
    salary: "$1500",
    link: "https://careers.google.com",
    notes: "Applied through LinkedIn",
    followUpDate: day(-3),
    daysAgo: 2,
  },
  {
    company: "Snappay",
    position: "React Developer",
    status: "applied",
    salary: "$1200",
    followUpDate: day(5),
    daysAgo: 1,
  },
  {
    company: "Shopify",
    position: "UI Engineer",
    status: "applied",
    salary: "$1700",
    followUpDate: day(2),
    daysAgo: 16,
  },
  {
    company: "Careem",
    position: "Junior Software Engineer",
    status: "interview",
    salary: "$1400",
    notes: "Online technical interview",
    followUpDate: day(-1),
    daysAgo: 9,
  },
  {
    company: "Spotify",
    position: "Frontend Engineer",
    status: "interview",
    salary: "$1800",
    notes: "Talked with the recruiter",
    followUpDate: day(4),
    daysAgo: 12,
  },
  {
    company: "Microsoft",
    position: "Web Developer",
    status: "offer",
    salary: "$2000",
    notes: "Offer received by email",
    daysAgo: 20,
  },
  {
    company: "Amazon",
    position: "UI Developer",
    status: "rejected",
    daysAgo: 25,
  },
  {
    company: "Airbnb",
    position: "React Engineer",
    status: "rejected",
    daysAgo: 30,
  },
];
