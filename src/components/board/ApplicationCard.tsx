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
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import PersonIcon from "@mui/icons-material/Person";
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
  const showFollowUp = app.status === "applied" || app.status === "interview";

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

        {app.contactName && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.5 }}>
            <PersonIcon sx={{ fontSize: 16, color: "text.secondary" }} />
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {app.contactName}
            </Typography>
          </Box>
        )}

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: 1 }}>
          {app.salary && <Chip size="small" label={app.salary} />}
          {app.followUpDate && showFollowUp && (
            <Chip
              size="small"
              color={overdue ? "error" : "default"}
              label={`${overdue ? "Overdue: " : "Follow-up: "}${app.followUpDate}`}
            />
          )}
        </Box>

        {(onEdit || onDelete) && (
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 0.5 }}>
            {app.contactEmail && (
              <IconButton
                size="small"
                component="a"
                href={`mailto:${app.contactEmail}`}
                title={app.contactEmail}
              >
                <EmailIcon fontSize="small" />
              </IconButton>
            )}
            {app.contactPhone && (
              <IconButton
                size="small"
                component="a"
                href={`tel:${app.contactPhone}`}
                title={app.contactPhone}
              >
                <PhoneIcon fontSize="small" />
              </IconButton>
            )}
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