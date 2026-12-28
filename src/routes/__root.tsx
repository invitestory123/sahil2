import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
} from "@tanstack/react-router";
import { useEffect } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sahil & Linh’s - Wedding Invitation" },
      {
        name: "description",
        content:
          "Come join us for fun, laughter and love on 16th January 2027 as we begin our new chapter in life!",
      },
      { name: "author", content: "InviteStory" },
      { name: "theme-color", content: "#7B1E2B" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://sahil--weds--linh.inviteby.top/" },
      { property: "og:site_name", content: "Sahil & Linh’s - Wedding Invitation" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:title", content: "Sahil & Linh’s - Wedding Invitation" },
      {
        property: "og:description",
        content:
          "Come join us for fun, laughter and love on 16th January 2027 as we begin our new chapter in life!",
      },
      { property: "og:logo", content: "https://sahil--weds--linh.inviteby.top/og-image.png" },
      { property: "og:image", content: "https://sahil--weds--linh.inviteby.top/og-image.png" },
      {
        property: "og:image:secure_url",
        content: "https://sahil--weds--linh.inviteby.top/og-image.png",
      },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Sahil & Linh’s Wedding Invitation — 16th January 2027",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:url", content: "https://sahil--weds--linh.inviteby.top/" },
      { name: "twitter:site", content: "@invitestory.in" },
      { name: "twitter:title", content: "Sahil & Linh’s - Wedding Invitation" },
      {
        name: "twitter:description",
        content:
          "Come join us for fun, laughter and love on 16th January 2027 as we begin our new chapter in life!",
      },
      { name: "twitter:image", content: "https://sahil--weds--linh.inviteby.top/og-image.png" },
      {
        name: "twitter:image:alt",
        content: "Sahil & Linh’s Wedding Invitation — 16th January 2027",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
