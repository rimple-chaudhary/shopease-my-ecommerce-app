import { NextResponse } from "next/server";

export const BOB_TOKEN_COOKIE = "bob_token";

/** Calls the members' backend. Returns null when it is unreachable or answers with something other than JSON. */
export async function fetchBob(path: string, init?: RequestInit) {
	try {
		const res = await fetch(`${process.env.BOB_API_BASE_URL}${path}`, init);
		return { status: res.status, data: await res.json() };
	} catch {
		return null;
	}
}

export const isBobConfigured = () => Boolean(process.env.BOB_API_BASE_URL);

export const bobNotConfigured = () =>
	NextResponse.json({ message: "The events service is not configured." }, { status: 503 });

export const bobUnavailable = () =>
	NextResponse.json({ message: "The events service is unavailable. Please try again." }, { status: 502 });
