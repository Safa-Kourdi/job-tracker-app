import { useEffect, useState } from "react";
import { useAuth } from "../features/auth/AuthContext";
import { subscribeApplications } from "../features/applications/api";
import type { Application } from "../types/application";

export function useApplications() {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!user) return;
    return subscribeApplications(
      user.uid,
      (apps) => {
        setApplications(apps);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      },
    );
  }, [user]);

  return { applications, loading, error };
}
