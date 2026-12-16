import { auth } from "@/lib/auth/server";

export default auth.middleware({
  loginUrl: "/auth/sign-in",
  // Auth screens and auth transport must remain reachable before a session.
  // The saved API is routed through so its own handler can return a JSON 401.
  // Member pages (/explore, /account) remain protected by this middleware.
  publicRoutes: ["/", "/auth/sign-in", "/auth/sign-up", "/api/auth/*", "/api/health", "/api/saved"],
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
