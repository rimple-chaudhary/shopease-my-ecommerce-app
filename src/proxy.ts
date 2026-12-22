import { BOB_TOKEN_COOKIE } from "@/lib/bobApi";
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl;
	const token = request.cookies.get(BOB_TOKEN_COOKIE)?.value;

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
