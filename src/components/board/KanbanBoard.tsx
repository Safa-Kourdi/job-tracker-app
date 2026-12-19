import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { Box, Chip, Paper, Typography } from "@mui/material";
import ApplicationCard from "./ApplicationCard";
import { COLUMNS } from "../../features/applications/constants";
import type { Application, Status } from "../../types/application";

interface Props {
  applications: Application[];
  onMove: (app: Application, status: Status) => void;
  onEdit: (app: Application) => void;
  onDelete: (app: Application) => void;
}

function DraggableCard({
  app,
  onEdit,
  onDelete,
}: {
  app: Application;
  onEdit: (app: Application) => void;
  onDelete: (app: Application) => void;
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: app.id,
  });

  return (
    <Box
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      sx={{ opacity: isDragging ? 0.4 : 1 }}
    >
      <ApplicationCard app={app} onEdit={onEdit} onDelete={onDelete} />
    </Box>
  );
}

function Column({
  status,
  label,
  color,
  apps,
  onEdit,
  onDelete,
}: {
  status: Status;
  label: string;
  color: string;
  apps: Application[];
  onEdit: (app: Application) => void;
  onDelete: (app: Application) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <Paper
      ref={setNodeRef}
      variant="outlined"
      //   sx={{
      //     flex: 1,
      //     minWidth: 260,
      //     p: 1.5,
      //     minHeight: 320,
      //     bgcolor: isOver ? "action.hover" : "grey.100",
      //     transition: "background-color 0.2s",
      //   }}
      sx={{
        p: 1.5,
        minHeight: { xs: 120, sm: 320 },
        bgcolor: isOver ? "action.selected" : "action.hover",
        transition: "background-color 0.2s",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
        <Box
          sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: color }}
        />
        <Typography sx={{ fontWeight: 700 }}>{label}</Typography>
        <Chip size="small" label={apps.length} />
      </Box>

      {apps.map((a) => (
        <DraggableCard key={a.id} app={a} onEdit={onEdit} onDelete={onDelete} />
      ))}

      {apps.length === 0 && (
        <Typography
          variant="body2"
          sx={{ color: "text.secondary", textAlign: "center", mt: 4 }}
        >
          Drop here
        </Typography>
      )}
    </Paper>
  );
}

export default function KanbanBoard({
  applications,
  onMove,
  onEdit,
  onDelete,
}: Props) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 8 },
    }),
  );

  const activeApp = applications.find((a) => a.id === activeId);

  const handleDragEnd = (e: DragEndEvent) => {
    setActiveId(null);
    if (!e.over) return;
    const app = applications.find((a) => a.id === e.active.id);
    const newStatus = e.over.id as Status;
    if (app && app.status !== newStatus) onMove(app, newStatus);
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={(e) => setActiveId(String(e.active.id))}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      {/* <Box sx={{ display: "flex", gap: 2, overflowX: "auto", pb: 2 }}> */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2,
          pb: 2,
        }}
      >
        {COLUMNS.map((c) => (
          <Column
            key={c.status}
            status={c.status}
            label={c.label}
            color={c.color}
            apps={applications.filter((a) => a.status === c.status)}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </Box>

      <DragOverlay>
        {activeApp ? <ApplicationCard app={activeApp} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
