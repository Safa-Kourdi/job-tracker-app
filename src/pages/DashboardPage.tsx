import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Alert,
  Button,
  CircularProgress,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Typography,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useAuth } from "../features/auth/AuthContext";
import { useNotify } from "../context/SnackbarContext";
import { useApplications } from "../hooks/useApplications";
import {
  addApplication,
  deleteApplication,
  restoreApplication,
  updateApplication,
} from "../features/applications/api";
import { COLUMNS } from "../features/applications/constants";
import { exportCsv, isOverdue } from "../features/applications/utils";
import KanbanBoard from "../components/board/KanbanBoard";
import ApplicationDialog from "../components/board/ApplicationDialog";
import BoardToolbar, { type SortKey } from "../components/board/BoardToolbar";
import StatsPanel from "../components/stats/StatsPanel";
import type {
  Application,
  ApplicationInput,
  Status,
} from "../types/application";
import { useColorMode } from "../context/ColorModeContext";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const notify = useNotify();
  const { mode, toggle } = useColorMode();
  const { applications, loading, error } = useApplications();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Application | null>(null);
  const [toDelete, setToDelete] = useState<Application | null>(null);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortKey>("newest");
  const [overdueOnly, setOverdueOnly] = useState(false);

  useEffect(() => {
    if (error)
      notify(
        "Failed to load applications. Check your Firestore rules.",
        "error",
      );
  }, [error, notify]);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = applications.filter(
      (a) =>
        (!q ||
          a.company.toLowerCase().includes(q) ||
          a.position.toLowerCase().includes(q)) &&
        (!overdueOnly || isOverdue(a)),
    );
    return [...list].sort((a, b) => {
      if (sort === "newest") return b.createdAt - a.createdAt;
      if (sort === "oldest") return a.createdAt - b.createdAt;
      return a.company.localeCompare(b.company);
    });
  }, [applications, search, sort, overdueOnly]);

  const openNew = () => {
    setEditing(null);
    setDialogOpen(true);
  };

  const openEdit = (app: Application) => {
    setEditing(app);
    setDialogOpen(true);
  };

  const handleSave = async (data: ApplicationInput) => {
    if (!user) return;
    try {
      if (editing) {
        await updateApplication(user.uid, editing.id, data);
        notify("Application updated");
      } else {
        await addApplication(user.uid, data);
        notify("Application added");
      }
      setDialogOpen(false);
    } catch {
      notify("Something went wrong. Please try again.", "error");
    }
  };

  const handleMove = async (app: Application, status: Status) => {
    if (!user) return;
    try {
      await updateApplication(user.uid, app.id, { status });
      const label = COLUMNS.find((c) => c.status === status)?.label;
      notify(`${app.company} moved to ${label}, "info"`);
    } catch {
      notify("Failed to move application.", "error");
    }
  };

const handleUndo = async (app: Application) => {
  if (!user) return;
  try {
    await restoreApplication(user.uid, app);
    notify("Application restored");
  } catch {
    notify("Failed to restore application.", "error");
  }
};

const confirmDelete = async () => {
  if (!user || !toDelete) return;
  const target = toDelete;
  setToDelete(null);
  try {
    await deleteApplication(user.uid, target.id);
    notify("Application deleted", "info", {
      label: "Undo",
      onClick: () => handleUndo(target),
    });
  } catch {
    notify("Failed to delete application.", "error");
  }
};

  const confirmLogout = async () => {
    setLogoutOpen(false);
    try {
      await logout();
      notify("Signed out", "info");
    } catch {
      notify("Failed to sign out.", "error");
    }
  };
  const handleExport = () => {
    exportCsv(visible);
    notify(`Exported ${visible.length} applications`);
  };
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
          mb: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, fontSize: { xs: "1.5rem", sm: "2.125rem" } }}
        >
          My Applications
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            alignItems: "center",
          }}
        >
          <Button variant="contained" startIcon={<AddIcon />} onClick={openNew}>
            Add
          </Button>
          <Button
            variant="outlined"
            startIcon={<FileDownloadIcon />}
            onClick={handleExport}
            disabled={visible.length === 0}
          >
            Export
          </Button>
          <IconButton onClick={toggle} aria-label="Toggle dark mode">
            {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
          <Button
            variant="outlined"
            color="error"
            onClick={() => setLogoutOpen(true)}
          >
            Logout
          </Button>
        </Box>
        {/* <Stack direction="row" spacing={1}>
          <Button variant="contained" startIcon={<AddIcon />} onClick={openNew}>
            Add
          </Button>
          <Button
            variant="outlined"
            color="error"
            onClick={() => setLogoutOpen(true)}
          >
            Logout
          </Button>
        </Stack> */}
      </Box>
      {/* <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 3 }}
      >
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          My Applications
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button variant="contained" startIcon={<AddIcon />} onClick={openNew}>
            Add
          </Button>
          <Button
            variant="outlined"
            color="error"
            onClick={() => setLogoutOpen(true)}
          >
            Logout
          </Button>
        </Stack>
      </Stack> */}
      {user?.isAnonymous && (
        <Alert
          severity="info"
          sx={{ mb: 3 }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => setLogoutOpen(true)}
            >
              Exit demo
            </Button>
          }
        >
          You're exploring a demo with sample data. Register to keep your own
          applications.
        </Alert>
      )}
      {loading ? (
        <Box sx={{ textAlign: "center", mt: 6 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {applications.length === 0 ? (
            <Typography sx={{ color: "text.secondary", mb: 2 }}>
              No applications yet. Click "Add" to start tracking.
            </Typography>
          ) : (
            <StatsPanel applications={applications} />
          )}

          <BoardToolbar
            search={search}
            onSearchChange={setSearch}
            sort={sort}
            onSortChange={setSort}
            overdueOnly={overdueOnly}
            onOverdueChange={setOverdueOnly}
          />

          {applications.length > 0 && visible.length === 0 && (
            <Typography sx={{ color: "text.secondary", mb: 2 }}>
              No matching applications.
            </Typography>
          )}

          <KanbanBoard
            applications={visible}
            onMove={handleMove}
            onEdit={openEdit}
            onDelete={setToDelete}
          />
        </>
      )}

      <ApplicationDialog
        open={dialogOpen}
        initial={editing}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />

      <Dialog open={!!toDelete} onClose={() => setToDelete(null)}>
        <DialogTitle>Delete application?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {user?.isAnonymous
              ? "Demo data will be lost when you exit."
              : "Are you sure you want to sign out of your account?"}
          </DialogContentText>
          {/* <DialogContentText>
            {toDelete?.company} - {toDelete?.position} will be removed
            permanently.
          </DialogContentText> */}
        </DialogContent>
        <DialogActions
          sx={{
            px: 3,
            pb: 2,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Button variant="contained" color="error" onClick={confirmDelete}>
            Delete
          </Button>
          <Button variant="outlined" onClick={() => setToDelete(null)}>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={logoutOpen} onClose={() => setLogoutOpen(false)}>
        <DialogTitle>Sign out?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to sign out of your account?
          </DialogContentText>
        </DialogContent>
        <DialogActions
          sx={{
            px: 3,
            pb: 2,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Button variant="contained" color="error" onClick={confirmLogout}>
            Logout
          </Button>
          <Button variant="outlined" onClick={() => setLogoutOpen(false)}>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
