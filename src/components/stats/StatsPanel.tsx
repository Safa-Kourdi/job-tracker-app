import { Box, Paper, Typography } from "@mui/material";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { COLUMNS } from "../../features/applications/constants";
import { getStats, weeklyData } from "../../features/applications/utils";
import type { Application } from "../../types/application";
function StatCard({
  label,
  value,
  color,
  wide,
}: {
  label: string;
  value: string | number;
  color: string;
  wide?: boolean;
}) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        gridColumn: wide ? { xs: "span 2", md: "auto" } : undefined,
      }}
    >
      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        {label}
      </Typography>
      <Typography variant="h4" sx={{ fontWeight: 700, color }}>
        {value}
      </Typography>
    </Paper>
  );
}
// function StatCard({
//   label,
//   value,
//   color,
// }: {
//   label: string;
//   value: string | number;
//   color: string;
// }) {
//   return (
//     <Paper variant="outlined" sx={{ p: 2 }}>
//       <Typography variant="body2" sx={{ color: "text.secondary" }}>
//         {label}
//       </Typography>
//       <Typography variant="h4" sx={{ fontWeight: 700, color }}>
//         {value}
//       </Typography>
//     </Paper>
//   );
// }

export default function StatsPanel({
  applications,
}: {
  applications: Application[];
}) {
  const stats = getStats(applications);
  const weekly = weeklyData(applications);
  const pie = COLUMNS.map((c) => ({
    name: c.label,
    value: stats[c.status],
    color: c.color,
  })).filter((d) => d.value > 0);

  return (
    <Box sx={{ mb: 3 }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(5, 1fr)" },
          gap: 2,
          mb: 2,
        }}
      >
        <StatCard label="Total" value={stats.total} color="#2563eb" />
        <StatCard label="Interviews" value={stats.interview} color="#f59e0b" />
        <StatCard label="Offers" value={stats.offer} color="#16a34a" />
        <StatCard
          label="Interview rate"
          value={`${stats.interviewRate}%`}
          color="#7c3aed"
        />
        <StatCard label="Overdue" value={stats.overdue} color="#dc2626" wide/>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 2,
        }}
      >
        <Paper variant="outlined" sx={{ p: 2 }}>
          <Typography sx={{ fontWeight: 600, mb: 1 }}>By status</Typography>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={pie}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                outerRadius={85}
              >
                {pie.map((d) => (
                  <Cell key={d.name} fill={d.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Paper>

        <Paper variant="outlined" sx={{ p: 2 }}>
          <Typography sx={{ fontWeight: 600, mb: 1 }}>
            Applications per week
          </Typography>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={weekly}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" name="Applications" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </Paper>
      </Box>
    </Box>
  );
}
