import type { Application } from "../../types/application";

export const isOverdue = (app: Application) =>
  !!app.followUpDate &&
  app.followUpDate < new Date().toISOString().slice(0, 10) &&
  (app.status === "applied" || app.status === "interview");

export function getStats(apps: Application[]) {
  const total = apps.length;
  const count = (s: Application["status"]) =>
    apps.filter((a) => a.status === s).length;

  const applied = count("applied");
  const interview = count("interview");
  const offer = count("offer");
  const rejected = count("rejected");

  return {
    total,
    applied,
    interview,
    offer,
    rejected,
    overdue: apps.filter(isOverdue).length,
    interviewRate: total ? Math.round(((interview + offer) / total) * 100) : 0,
  };
}

export function weeklyData(apps: Application[], weeks = 8) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7)); // Monday

  const buckets = Array.from({ length: weeks }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() - (weeks - 1 - i) * 7);
    return {
      start: d.getTime(),
      label: `${d.getDate()}/${d.getMonth() + 1}`,
      count: 0,
    };
  });

  apps.forEach((a) => {
    const idx = buckets.findIndex(
      (b, i) =>
        a.createdAt >= b.start &&
        (i === weeks - 1 || a.createdAt < buckets[i + 1].start),
    );
    if (idx >= 0) buckets[idx].count++;
  });

  return buckets.map(({ label, count }) => ({ label, count }));
}

export function exportCsv(apps: Application[]) {
  const headers = [
    "Company",
    "Position",
    "Status",
    "Salary",
    "Link",
    "Follow-up date",
    "Contact name",
    "Contact email",
    "Contact phone",
    "Notes",
    "Created",
  ];
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;

  const rows = apps.map((a) =>
    [
      a.company,
      a.position,
      a.status,
      a.salary ?? "",
      a.link ?? "",
      a.followUpDate ?? "",
      a.contactName ?? "",
      a.contactEmail ?? "",
      a.contactPhone ?? "",
      a.notes ?? "",
      new Date(a.createdAt).toISOString().slice(0, 10),
    ]
      .map(esc)
      .join(","),
  );

  const csv = "\uFEFF" + [headers.map(esc).join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "job-applications.csv";
  a.click();
  URL.revokeObjectURL(url);
}
