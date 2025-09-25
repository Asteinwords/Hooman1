import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getToken } from "next-auth/jwt"

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request })

  // Check if user is authenticated
  if (!token) {
    // Redirect to signin page if not authenticated
    return NextResponse.redirect(new URL("/auth/signin", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/onboarding", "/onboarding2", "/onboarding3","/onboarding4","/onboarding5","/onboarding6",
    "/onboarding7",
    "/onboarding8",
    "/onboarding9",
    "/onboarding10",
    "/onboarding11",
    "/onboarding12",
    "/onboarding13", "/dashboard", "/questionnaire"],
};
