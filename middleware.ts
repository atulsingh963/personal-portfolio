// import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Define the routes that need protection
// const isProtectedRoute = createRouteMatcher([
//   "/dashboard(.*)", // Protects all /dashboard routes for the admin panel
// ]);

import { NextResponse } from "next/server";

export default function middleware(req: any) {
  // if (isProtectedRoute(req)) {
  //   await auth.protect();
  // }
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
