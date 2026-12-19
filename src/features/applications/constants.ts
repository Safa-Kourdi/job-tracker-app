import type { Status } from "../../types/application";

export const COLUMNS: { status: Status; label: string; color: string }[] = [
  { status: "applied", label: "Applied", color: "#2563eb" },
  { status: "interview", label: "Interview", color: "#f59e0b" },
  { status: "offer", label: "Offer", color: "#16a34a" },
  { status: "rejected", label: "Rejected", color: "#dc2626" },
];
