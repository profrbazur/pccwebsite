import type { Configuration } from "@azure/msal-browser";
import { LogLevel } from "@azure/msal-browser";
import {
  microsoftClientId,
  microsoftRedirectUri,
  microsoftTenantId,
} from "./ssoStatus";

/**
 * Only imported dynamically from msalClient.ts (alongside the
 * @azure/msal-browser package itself) so this never lands in the
 * initial/public-site bundle. See ssoStatus.ts for the lightweight,
 * dependency-free config check used everywhere else.
 */
export function buildMsalConfig(): Configuration {
  const redirectUri =
    microsoftRedirectUri || `${window.location.origin}/auth/callback`;

  return {
    auth: {
      clientId: microsoftClientId || "00000000-0000-0000-0000-000000000000",
      authority: `https://login.microsoftonline.com/${microsoftTenantId || "common"}`,
      redirectUri,
      postLogoutRedirectUri: "/",
      navigateToLoginRequestUrl: true,
    },
    cache: {
      cacheLocation: "sessionStorage",
      storeAuthStateInCookie: false,
    },
    system: {
      loggerOptions: {
        loggerCallback: (level, message, containsPii) => {
          if (containsPii) return;
          if (level === LogLevel.Error) console.error(message);
        },
      },
    },
  };
}
