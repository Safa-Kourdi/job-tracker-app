import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Divider,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import { useAuth } from "../features/auth/AuthContext";
import { useNotify } from "../context/SnackbarContext";
import { seedDemo } from "../features/applications/api";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "At least 6 characters"),
});
type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const { login, register: signup, loginWithGoogle, loginAsGuest } = useAuth();
  const navigate = useNavigate();
  const notify = useNotify();
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");
  const [guestLoading, setGuestLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const field = (name: keyof FormData) => {
    const { ref, ...rest } = register(name);
    return {
      ...rest,
      inputRef: ref,
      error: !!errors[name],
      helperText: errors[name]?.message,
    };
  };

const onSubmit = async (data: FormData) => {
  setError("");
  try {
    if (isRegister) await signup(data.email, data.password);
    else await login(data.email, data.password);
    notify(isRegister ? "Account created" : "Welcome back!");
    navigate("/");
  } catch {
    setError("Authentication failed. Check your credentials.");
  }
};

const google = async () => {
  try {
    await loginWithGoogle();
    notify("Signed in with Google");
    navigate("/");
  } catch {
    setError("Google sign-in failed.");
  }
};

const guest = async () => {
  setError("");
  setGuestLoading(true);
  try {
    const cred = await loginAsGuest();
    await seedDemo(cred.user.uid);
    notify("Welcome to the demo!", "info");
    navigate("/");
  } catch {
    setError("Could not start the demo. Please try again.");
  } finally {
    setGuestLoading(false);
  }
};

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
        bgcolor: "background.default",
      }}
    >
      <Paper
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        elevation={3}
        sx={{ p: 4, width: "100%", maxWidth: 400 }}
      >
        <Stack spacing={2}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, textAlign: "center" }}
          >
            {isRegister ? "Create account" : "Sign in"}
          </Typography>

          <TextField label="Email" fullWidth {...field("email")} />
          <TextField
            label="Password"
            type="password"
            fullWidth
            {...field("password")}
          />

          {error && <Alert severity="error">{error}</Alert>}

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={isSubmitting}
          >
            {isRegister ? "Register" : "Login"}
          </Button>

          <Divider>or</Divider>

          <Button
            variant="outlined"
            startIcon={<GoogleIcon />}
            onClick={google}
          >
            Continue with Google
          </Button>
          <Button
            variant="contained"
            color="success"
            onClick={guest}
            disabled={guestLoading}
          >
            {guestLoading ? "Preparing demo..." : "Try demo (no sign-up)"}
          </Button>
          <Typography variant="body2" sx={{ textAlign: "center" }}>
            <Link
              component="button"
              type="button"
              onClick={() => setIsRegister(!isRegister)}
            >
              {isRegister ? "Have an account? Sign in" : "No account? Register"}
            </Link>
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
}
