import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { RouteLoadingFallback } from "@/components/ui/RouteLoadingFallback";
import { SkipLink } from "./SkipLink";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { RouteTransition } from "./RouteTransition";

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <Header />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<RouteLoadingFallback />}>
          <RouteTransition>
            <Outlet />
          </RouteTransition>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
