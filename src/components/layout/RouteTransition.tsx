import { useLayoutEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

/**
 * Wraps route content so navigating between pages feels like a transition
 * rather than an abrupt swap: scrolls to top synchronously (before paint,
 * so there's no visible jump-then-scroll), then fades/rises the new page's
 * content in. Keyed by pathname so React remounts this element — and so
 * the CSS animation replays — even when the same page component instance
 * would otherwise be reused (e.g. /academics/:slug to another slug).
 */
export function RouteTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div key={pathname} className="animate-page-fade motion-reduce:animate-none">
      {children}
    </div>
  );
}
