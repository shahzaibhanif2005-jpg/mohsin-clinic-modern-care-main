import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();
  let isInitialBrowserNavigation = true;

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    getScrollRestorationKey: (location) => {
      if (
        location.pathname === "/" &&
        !location.hash &&
        (typeof window === "undefined" || isInitialBrowserNavigation)
      ) {
        return `initial-home:${location.href}`;
      }

      return location.state.__TSR_key || location.href;
    },
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  if (typeof window !== "undefined") {
    router.subscribe("onRendered", () => {
      isInitialBrowserNavigation = false;
    });

    // TanStack re-enables native restoration on pagehide; keep homepage reloads at the top.
    window.addEventListener("pagehide", () => {
      if (window.location.pathname === "/" && !window.location.hash) {
        window.history.scrollRestoration = "manual";
      }
    });
  }

  return router;
};
