import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

type Mode = "light" | "dark";

interface Ctx {
  mode: Mode;
  toggle: () => void;
}

const ColorModeCtx = createContext<Ctx | null>(null);

const getInitialMode = (): Mode => {
  try {
    const saved = localStorage.getItem("color-mode");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* ignore */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export function ColorModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>(getInitialMode);

  useEffect(() => {
    try {
      localStorage.setItem("color-mode", mode);
    } catch {
      /* ignore */
    }
  }, [mode]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: "#2563eb" },
          background:
            mode === "light"
              ? { default: "#f3f4f6", paper: "#ffffff" }
              : { default: "#0f172a", paper: "#1e293b" },
        },
        shape: { borderRadius: 10 },
      }),
    [mode],
  );

  const value = useMemo(
    () => ({
      mode,
      toggle: () => setMode((m) => (m === "light" ? "dark" : "light")),
    }),
    [mode],
  );

  return (
    <ColorModeCtx.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeCtx.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useColorMode() {
  const ctx = useContext(ColorModeCtx);
  if (!ctx)
    throw new Error("useColorMode must be used inside ColorModeProvider");
  return ctx;
}
