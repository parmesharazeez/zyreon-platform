import { clerkMiddleware } from "@clerk/nextjs/server";

const publicRoutes = [
  "/",
  "/services",
  "/systems",
  "/workshops",
  "/lab",
  "/quizzes",
  "/challenges",
  "/case-studies",
  "/about",
  "/insights",
  "/contact",
  "/community",
  "/sign-in",
  "/sign-up",
  "/login",
  "/invite",
  "/privacy",
  "/terms",
  "/diagnostic",
  "/demo",
  "/api/webhooks/razorpay",
  "/api/webhooks/leads",
  "/app",
  "/admin",
  "/api/platform",
  "/api/assessment",
  "/api/webhooks/clerk",
];

function isPublic(pathname: string) {
  return publicRoutes.some(
    (route) =>
      pathname === route || (route !== "/" && pathname.startsWith(`${route}/`)),
  );
}

export default clerkMiddleware(async (auth, request) => {
  if (!isPublic(request.nextUrl.pathname)) await auth.protect();
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|txt)).*)",
    "/(api|trpc)(.*)",
  ],
};
