import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AccountInfo } from "@azure/msal-browser";
import { getMsalInstance } from "./msalClient";
import { isMicrosoftSsoConfigured, loginRequest } from "./ssoStatus";
import type { AuthenticatedMicrosoftIdentity } from "./identity";

interface AuthContextValue {
  isSsoConfigured: boolean;
  isAuthenticated: boolean;
  isResolving: boolean;
  identity: AuthenticatedMicrosoftIdentity | null;
  signInWithMicrosoft: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function toIdentity(account: AccountInfo): AuthenticatedMicrosoftIdentity {
  return {
    tenantId: account.tenantId,
    entraObjectId: account.localAccountId,
    userPrincipalName: account.username,
    displayName: account.name ?? account.username,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [identity, setIdentity] =
    useState<AuthenticatedMicrosoftIdentity | null>(null);
  const [isResolving, setIsResolving] = useState(isMicrosoftSsoConfigured);

  useEffect(() => {
    if (!isMicrosoftSsoConfigured) return;

    let cancelled = false;

    getMsalInstance()
      .then(async (msal) => {
        const result = await msal.handleRedirectPromise();
        if (cancelled) return;

        const account = result?.account ?? msal.getActiveAccount();
        if (account) {
          msal.setActiveAccount(account);
          setIdentity(toIdentity(account));
        }
      })
      .catch((error: unknown) => {
        console.error("Microsoft sign-in redirect handling failed", error);
      })
      .finally(() => {
        if (!cancelled) setIsResolving(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const signInWithMicrosoft = useCallback(async () => {
    if (!isMicrosoftSsoConfigured) {
      throw new Error(
        "Microsoft 365 Single Sign-On will be available when PCC's Microsoft 365 environment is activated (Phase 2 — see docs/PROJECT_DECISIONS.md)."
      );
    }
    const msal = await getMsalInstance();
    await msal.loginRedirect(loginRequest);
  }, []);

  const signOut = useCallback(async () => {
    if (!isMicrosoftSsoConfigured) {
      setIdentity(null);
      return;
    }
    const msal = await getMsalInstance();
    await msal.logoutRedirect();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      isSsoConfigured: isMicrosoftSsoConfigured,
      isAuthenticated: identity !== null,
      isResolving,
      identity,
      signInWithMicrosoft,
      signOut,
    }),
    [identity, isResolving, signInWithMicrosoft, signOut]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components -- co-located with AuthProvider deliberately; splitting a one-line hook into its own file for HMR granularity isn't worth the indirection.
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
