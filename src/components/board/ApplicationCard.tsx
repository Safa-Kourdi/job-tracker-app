import {
  Box,
  Card,
  CardContent,
  Chip,
  IconButton,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import type { Application } from "../../types/application";
import { COLUMNS } from "../../features/applications/constants";
import { isOverdue } from "../../features/applications/utils";

interface Props {
  app: Application;
  onEdit?: (app: Application) => void;
  onDelete?: (app: Application) => void;
}

export default function ApplicationCard({ app, onEdit, onDelete }: Props) {
  const color = COLUMNS.find((c) => c.status === app.status)?.color ?? "#999";

  const overdue = isOverdue(app);

  return (
    <Card
      variant="outlined"
      sx={{ mb: 1.5, borderLeft: `4px solid ${color}`, cursor: "grab" }}
    >
      <CardContent sx={{ p: 1.5, "&:last-child": { pb: 1 } }}>
        <Typography sx={{ fontWeight: 600 }}>{app.company}</Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {app.position}
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: 1 }}>
          {app.salary && <Chip size="small" label={app.salary} />}
          {app.followUpDate &&
            (app.status === "applied" || app.status === "interview") && (
              <Chip
                size="small"
                color={overdue ? "error" : "default"}
                label={`${overdue ? "Overdue: " : "Follow-up: "}${app.followUpDate}`}
              />
            )}
        </Box>

        {(onEdit || onDelete) && (
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 0.5 }}>
            {app.link && (
              <IconButton
                size="small"
                component="a"
                href={app.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <OpenInNewIcon fontSize="small" />
              </IconButton>
            )}
            {onEdit && (
              <IconButton size="small" onClick={() => onEdit(app)}>
                <EditIcon fontSize="small" />
              </IconButton>
            )}
            {onDelete && (
              <IconButton
                size="small"
                color="error"
                onClick={() => onDelete(app)}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            )}
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
