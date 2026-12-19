import { Navigate, Outlet } from "react-router-dom";
import { Box, CircularProgress } from "@mui/material";
import { useAuth } from "../features/auth/AuthContext";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
