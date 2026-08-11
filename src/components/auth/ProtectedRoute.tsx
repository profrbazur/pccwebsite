import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/auth/AuthContext";
import { LoadingState } from "@/components/ui/LoadingState";

/**
 * Foundation for the future portal's route guard. Today this will always
 * redirect to /login for unauthenticated visitors, since there is no
 * production identity backend wired up yet — see docs/AUTHENTICATION_ARCHITECTURE.md.
 */
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isResolving } = useAuth();
  const location = useLocation();

  if (isResolving) {
    return <LoadingState label="Checking your sign-in status…" />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <>{children}</>;
}
