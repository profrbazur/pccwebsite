import type {
  AuthenticationResult,
  PublicClientApplication,
} from "@azure/msal-browser";

let initPromise: Promise<PublicClientApplication> | null = null;

/**
 * Lazily loads @azure/msal-browser and creates+initializes the single MSAL
 * instance for the app. Both the dynamic import() here and in msalConfig.ts
 * keep MSAL (and its ~140KB) out of every bundle except the one loaded when
 * a visitor actually opens /login or /auth/callback. `import type` above is
 * erased at build time, so it doesn't undo that.
 */
export function getMsalInstance(): Promise<PublicClientApplication> {
  if (initPromise) return initPromise;

  initPromise = Promise.all([
    import("@azure/msal-browser"),
    import("./msalConfig"),
  ]).then(async ([{ PublicClientApplication, EventType }, { buildMsalConfig }]) => {
    const instance = new PublicClientApplication(buildMsalConfig());
    await instance.initialize();

    const active = instance.getActiveAccount();
    if (!active && instance.getAllAccounts().length > 0) {
      instance.setActiveAccount(instance.getAllAccounts()[0]);
    }

    instance.addEventCallback((event) => {
      if (event.eventType === EventType.LOGIN_SUCCESS && event.payload) {
        const result = event.payload as AuthenticationResult;
        if (result.account) {
          instance.setActiveAccount(result.account);
        }
      }
    });

    return instance;
  });

  return initPromise;
}
