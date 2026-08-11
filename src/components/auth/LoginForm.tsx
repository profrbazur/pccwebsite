import { useState, type FormEvent } from "react";

/**
 * Traditional username/password login. This is a non-production scaffold:
 * there is no backend to authenticate against yet, so submitting never
 * fakes a successful sign-in — it explains the real status instead. Wire
 * this to a real identity backend (or retire it in favor of Microsoft SSO
 * only) before this becomes production-facing.
 */
export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(
      "PCC Account sign-in is not yet connected to an identity backend. Students, faculty, and personnel should use Sign in with Microsoft once it is activated, or contact the IT office."
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div>
        <label htmlFor="login-username" className="block text-sm font-medium text-pcc-green-950">
          Username / School Account
        </label>
        <input
          id="login-username"
          name="username"
          type="text"
          autoComplete="username"
          className="mt-1.5 block w-full rounded-md border border-pcc-green-200 px-3 py-2 text-sm shadow-sm focus:border-pcc-green-500 focus:outline-none focus:ring-1 focus:ring-pcc-green-500"
        />
      </div>

      <div>
        <label htmlFor="login-password" className="block text-sm font-medium text-pcc-green-950">
          Password
        </label>
        <div className="relative mt-1.5">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            className="block w-full rounded-md border border-pcc-green-200 px-3 py-2 pr-16 text-sm shadow-sm focus:border-pcc-green-500 focus:outline-none focus:ring-1 focus:ring-pcc-green-500"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute inset-y-0 right-0 px-3 text-xs font-medium text-pcc-green-700 hover:text-pcc-green-900"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <label htmlFor="login-remember" className="flex items-center gap-2 text-pcc-green-900/80">
          <input
            id="login-remember"
            name="remember"
            type="checkbox"
            className="h-4 w-4 rounded border-pcc-green-300 text-pcc-green-700 focus:ring-pcc-green-500"
          />
          Remember me
        </label>
        <button
          type="button"
          onClick={() =>
            setStatus(
              "Password reset isn't connected to a backend yet. Contact the PCC IT office for account help."
            )
          }
          className="font-medium text-pcc-green-700 hover:underline"
        >
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-md bg-pcc-green-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 ease-standard hover:bg-pcc-green-700 active:scale-[0.98]"
      >
        Sign In
      </button>

      {status && (
        <p role="status" className="rounded-md bg-pcc-green-50 p-3 text-sm text-pcc-green-900">
          {status}
        </p>
      )}
    </form>
  );
}
