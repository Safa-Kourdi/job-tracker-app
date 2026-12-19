import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { Alert, Snackbar, type AlertColor } from "@mui/material";

interface Msg {
  text: string;
  severity: AlertColor;
  key: number;
}

type Notify = (text: string, severity?: AlertColor) => void;

const Ctx = createContext<Notify | null>(null);

export function SnackbarProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<Msg | null>(null);
  const [open, setOpen] = useState(false);

  const notify = useCallback<Notify>((text, severity = "success") => {
    setMsg({ text, severity, key: Date.now() });
    setOpen(true);
  }, []);

  return (
    <Ctx.Provider value={notify}>
      {children}
      <Snackbar
        key={msg?.key}
        open={open}
        autoHideDuration={3000}
        onClose={(_, reason) => {
          if (reason === "clickaway") return;
          setOpen(false);
        }}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={msg?.severity ?? "success"}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {msg?.text}
        </Alert>
      </Snackbar>
    </Ctx.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useNotify() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useNotify must be used inside SnackbarProvider");
  return ctx;
}
