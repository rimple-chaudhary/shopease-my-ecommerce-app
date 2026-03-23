import { NextResponse } from "next/server";

const REMOTE_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.escuelajs.co/api/v1";

export async function GET() {
	try {
		const res = await fetch(`${REMOTE_BASE}/categories?limit=5`, {
			method: "GET",
			headers: { "Content-Type": "application/json" },
		});

		const data = await res.json();
		return NextResponse.json(data, { status: res.status });
	} catch {
		return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
	}
}
