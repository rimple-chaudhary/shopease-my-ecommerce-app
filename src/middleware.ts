import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl;
	const token = request.cookies.get("bob_token")?.value;

	// Allow login page
	if (pathname === "/bob/login") {
		return NextResponse.next();
	}

	// Protect all /bob/* routes — redirect to login if no token
	if (pathname.startsWith("/bob")) {
		if (!token) {
			return NextResponse.redirect(new URL("/bob/login", request.url));
		}
	}

	return NextResponse.next();
}

export const config = {
	matcher: "/bob/:path*",
};
