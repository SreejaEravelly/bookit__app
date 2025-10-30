import { NextResponse } from "next/server";
import checkAuth from "./app/actions/checkAuth";

export async function middleware(request) {
   const {isAuthenticated} = await checkAuth();

   if(!isAuthenticated) {
    return NextResponse.redirect(new URL("/login", request.url));
   }

  return NextResponse.next(); // ✅ always return this to continue the request
}

export const config = {
  matcher: ["/bookings"], // applies only to /login route
};
