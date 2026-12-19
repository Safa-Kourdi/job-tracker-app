import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  MenuItem,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { COLUMNS } from "../../features/applications/constants";
import type {
  Application,
  ApplicationInput,
  Status,
} from "../../types/application";

interface Props {
  open: boolean;
  initial: Application | null;
  onClose: () => void;
  onSave: (data: ApplicationInput) => Promise<void>;
}

const empty: ApplicationInput = {
  company: "",
  position: "",
  status: "applied",
  salary: "",
  link: "",
  notes: "",
  followUpDate: "",
  contactName: "",
  contactEmail: "",
  contactPhone: "",
};

export default function ApplicationDialog({
  open,
  initial,
  onClose,
  onSave,
}: Props) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      fullScreen={fullScreen}
    >
      <DialogForm initial={initial} onClose={onClose} onSave={onSave} />
    </Dialog>
  );
}

function DialogForm({ initial, onClose, onSave }: Omit<Props, "open">) {
  const [form, setForm] = useState<ApplicationInput>(
    initial
      ? {
          company: initial.company,
          position: initial.position,
          status: initial.status,
          salary: initial.salary ?? "",
          link: initial.link ?? "",
          notes: initial.notes ?? "",
          followUpDate: initial.followUpDate ?? "",
          contactName: initial.contactName ?? "",
          contactEmail: initial.contactEmail ?? "",
          contactPhone: initial.contactPhone ?? "",
        }
      : empty,
  );
  const [errors, setErrors] = useState<{
    company?: string;
    position?: string;
    contactEmail?: string;
  }>({});
  const [saving, setSaving] = useState(false);

  const set =
    (key: keyof ApplicationInput) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const email = (form.contactEmail ?? "").trim();
    const next = {
      company: form.company.trim() ? undefined : "Company is required",
      position: form.position.trim() ? undefined : "Position is required",
      contactEmail:
        email && !/^\S+@\S+\.\S+$/.test(email) ? "Invalid email" : undefined,
    };
    setErrors(next);
    if (next.company || next.position || next.contactEmail) return;

    const link = (form.link ?? "").trim();
    setSaving(true);
    await onSave({
      ...form,
      company: form.company.trim(),
      position: form.position.trim(),
      link: link && !/^https?:\/\//i.test(link) ? `https://${link}` : link,
      contactName: (form.contactName ?? "").trim(),
      contactEmail: email,
      contactPhone: (form.contactPhone ?? "").trim(),
    });
    setSaving(false);
  };

  return (
    <form onSubmit={submit}>
      <DialogTitle>
        {initial ? "Edit application" : "New application"}
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          <TextField
            label="Company"
            value={form.company}
            onChange={set("company")}
            error={!!errors.company}
            helperText={errors.company}
            autoFocus
            fullWidth
          />
          <TextField
            label="Position"
            value={form.position}
            onChange={set("position")}
            error={!!errors.position}
            helperText={errors.position}
            fullWidth
          />
          <TextField
            select
            label="Status"
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value as Status })
            }
            fullWidth
          >
            {COLUMNS.map((c) => (
              <MenuItem key={c.status} value={c.status}>
                {c.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Salary"
            value={form.salary ?? ""}
            onChange={set("salary")}
            fullWidth
          />
          <TextField
            label="Job link"
            value={form.link ?? ""}
            onChange={set("link")}
            fullWidth
          />
          <TextField
            label="Follow-up date"
            type="date"
            value={form.followUpDate ?? ""}
            onChange={set("followUpDate")}
            slotProps={{ inputLabel: { shrink: true } }}
            fullWidth
          />

          <Divider />
          <Typography variant="subtitle2" sx={{ color: "text.secondary" }}>
            Contact person
          </Typography>

          <TextField
            label="Name"
            value={form.contactName ?? ""}
            onChange={set("contactName")}
            fullWidth
          />
          <TextField
            label="Email"
            value={form.contactEmail ?? ""}
            onChange={set("contactEmail")}
            error={!!errors.contactEmail}
            helperText={errors.contactEmail}
            fullWidth
          />
          <TextField
            label="Phone"
            value={form.contactPhone ?? ""}
            onChange={set("contactPhone")}
            fullWidth
          />

          <Divider />
          <TextField
            label="Notes"
            value={form.notes ?? ""}
            onChange={set("notes")}
            multiline
            minRows={3}
            fullWidth
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="contained" disabled={saving}>
          Save
        </Button>
      </DialogActions>
    </form>
  );
}
