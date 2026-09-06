import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher([
  "/",
  "/workshops",
  "/workshops/(.*)",
  "/quizzes",
  "/quizzes/(.*)",
  "/challenges",
  "/challenges/(.*)",
  "/api/webhooks(.*)"
]);

export default clerkMiddleware((auth, req) => {
  if (!isPublicRoute(req)) {
    auth().protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|txt)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
