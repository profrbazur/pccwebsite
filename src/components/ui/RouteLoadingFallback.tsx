import { LoadingState } from "./LoadingState";

/**
 * Suspense fallback for a route-level lazy chunk. Route chunks are tiny
 * (a few KB — see the build output), so most loads finish before a human
 * would ever perceive them; the animation-delay means the spinner only
 * becomes visible if the load actually takes long enough to notice,
 * instead of flashing on and off for a 20ms fetch.
 */
export function RouteLoadingFallback() {
  return (
    <div className="animate-fade-in [animation-delay:150ms] [animation-fill-mode:backwards]">
      <LoadingState label="Loading page…" />
    </div>
  );
}
