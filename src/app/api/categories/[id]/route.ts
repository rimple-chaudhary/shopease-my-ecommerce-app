import { NextRequest, NextResponse } from "next/server";

const REMOTE_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.escuelajs.co/api/v1";

export async function GET(req: NextRequest) {
	try {
		const { pathname } = new URL(req.url);
		const parts = pathname.split("/");
		const id = parts[parts.length - 1];

		const res = await fetch(`${REMOTE_BASE}/categories/${id}`, {
			method: "GET",
			headers: { "Content-Type": "application/json" },
		});

		const data = await res.json();
		return NextResponse.json(data, { status: res.status });
	} catch {
		return NextResponse.json({ error: "Failed to fetch category" }, { status: 500 });
	}
}
