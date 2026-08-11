/**
 * Pure, dependency-free read of the Microsoft SSO env vars. Deliberately
 * does NOT import @azure/msal-browser — this file is imported at app
 * startup (AuthContext) to decide whether to show the SSO button as
 * enabled, and pulling in the ~140KB MSAL library just to check three env
 * vars would bloat every page's bundle. The actual MSAL library is loaded
 * lazily by msalClient.ts only when a user opens /login or /auth/callback.
 */
export const microsoftClientId = import.meta.env.VITE_MICROSOFT_CLIENT_ID;
export const microsoftTenantId = import.meta.env.VITE_MICROSOFT_TENANT_ID;
export const microsoftRedirectUri = import.meta.env.VITE_MICROSOFT_REDIRECT_URI;

/**
 * True once PCC's IT administrator has registered an Entra ID app and the
 * three VITE_MICROSOFT_* variables are populated. Until then the SSO button
 * stays visible but disabled — see MicrosoftSignInButton.
 */
export const isMicrosoftSsoConfigured = Boolean(
  microsoftClientId && microsoftTenantId
);

/**
 * Minimal Microsoft Graph scopes needed to resolve the signed-in user's
 * identity (openid/profile) and read their basic profile (User.Read) so the
 * portal can display a name/photo. Widen only when a specific module needs more.
 */
export const loginRequest = {
  scopes: ["openid", "profile", "User.Read"],
};
