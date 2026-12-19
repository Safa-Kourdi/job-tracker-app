import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { Alert, Button, Snackbar, type AlertColor } from "@mui/material";

interface SnackAction {
  label: string;
  onClick: () => void;
}

interface Msg {
  text: string;
  severity: AlertColor;
  key: number;
  action?: SnackAction;
}

type Notify = (
  text: string,
  severity?: AlertColor,
  action?: SnackAction,
) => void;

const Ctx = createContext<Notify | null>(null);

export function SnackbarProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<Msg | null>(null);
  const [open, setOpen] = useState(false);

  const notify = useCallback<Notify>((text, severity = "success", action) => {
    setMsg({ text, severity, action, key: Date.now() });
    setOpen(true);
  }, []);

  return (
    <Ctx.Provider value={notify}>
      {children}
      <Snackbar
        key={msg?.key}
        open={open}
        autoHideDuration={msg?.action ? 6000 : 3000}
        onClose={(_, reason) => {
          if (reason === "clickaway") return;
          setOpen(false);
        }}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={msg?.severity ?? "success"}
          variant="filled"
          sx={{ width: "100%", alignItems: "center" }}
          action={
            msg?.action ? (
              <Button
                color="inherit"
                size="small"
                sx={{ fontWeight: 700 }}
                onClick={() => {
                  setOpen(false);
                  msg.action?.onClick();
                }}
              >
                {msg.action.label}
              </Button>
            ) : undefined
          }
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
