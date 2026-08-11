import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/auth/AuthContext";
import { LoadingState } from "@/components/ui/LoadingState";
import { Seo } from "@/components/ui/Seo";

/**
 * Landing point for the Microsoft Entra ID redirect (VITE_MICROSOFT_REDIRECT_URI).
 * AuthProvider already calls handleRedirectPromise() on mount; this page just
 * waits for that to resolve, then forwards the user into the portal or back
 * to /login on failure.
 */
export function AuthCallbackPage() {
  const { isResolving, isAuthenticated } = useAuth();

  useEffect(() => {
    document.title = "Signing you in… | Polangui Community College";
  }, []);

  if (isResolving) {
    return (
      <>
        <Seo title="Signing In" description="Completing Microsoft sign-in." path="/auth/callback" />
        <LoadingState label="Completing sign-in with Microsoft…" />
      </>
    );
  }

  return <Navigate to={isAuthenticated ? "/portal/dashboard" : "/login"} replace />;
}
