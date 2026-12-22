import { BOB_TOKEN_COOKIE, bobNotConfigured, bobUnavailable, fetchBob, isBobConfigured } from "@/lib/bobApi";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
	if (!isBobConfigured()) return bobNotConfigured();

	const body = await req.json().catch(() => null);
	const { email, password } = body ?? {};
	if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
		return NextResponse.json({ message: "Email and password are required." }, { status: 400 });
	}

	const result = await fetchBob("/api/v2/login", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ type: "password", email, password }),
	});
	if (!result) return bobUnavailable();

	const { success, role, message, token } = result.data ?? {};
	const res = NextResponse.json({ success, role, message }, { status: result.status });

	// The token stays in an httpOnly cookie. It is never sent to page JavaScript.
	if (success && token && String(role).toLowerCase() === "public member") {
		res.cookies.set(BOB_TOKEN_COOKIE, token, {
			httpOnly: true,
			sameSite: "lax",
			secure: process.env.NODE_ENV === "production",
			path: "/",
		});
	}
	return res;
}
