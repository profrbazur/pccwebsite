import { useState } from "react";
import { useAuth } from "@/auth/AuthContext";

function MicrosoftLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 21 21" className="h-5 w-5 flex-none">
      <rect x="1" y="1" width="9" height="9" fill="#f25022" />
      <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
      <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
      <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
    </svg>
  );
}

export function MicrosoftSignInButton() {
  const { isSsoConfigured, signInWithMicrosoft } = useAuth();
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setError(null);
    setIsRedirecting(true);
    try {
      await signInWithMicrosoft();
    } catch (err) {
      setIsRedirecting(false);
      setError(
        err instanceof Error ? err.message : "Microsoft sign-in failed."
      );
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={!isSsoConfigured || isRedirecting}
        aria-describedby="microsoft-sso-status"
        className="flex w-full items-center justify-center gap-3 rounded-md border border-pcc-green-200 bg-white px-6 py-3 text-sm font-semibold text-pcc-green-950 shadow-sm transition-all duration-200 ease-standard hover:border-pcc-green-400 hover:bg-pcc-green-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-white disabled:active:scale-100"
      >
        <MicrosoftLogo />
        {isRedirecting ? "Redirecting to Microsoft…" : "Sign in with Microsoft"}
      </button>
      <p id="microsoft-sso-status" className="mt-2 text-center text-xs text-pcc-green-900/60">
        {isSsoConfigured
          ? "You'll be redirected to your organization's Microsoft 365 sign-in."
          : "Microsoft 365 Single Sign-On will be available when PCC's Microsoft 365 environment is activated."}
      </p>
      {error && (
        <p role="alert" className="mt-2 text-center text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
