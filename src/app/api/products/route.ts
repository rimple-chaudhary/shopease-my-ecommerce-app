import { NextRequest, NextResponse } from "next/server";

const REMOTE_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.escuelajs.co/api/v1";

export async function GET(req: NextRequest) {
	try {
		const { searchParams } = new URL(req.url);
		const limit = searchParams.get("limit") || "16";
		const offset = searchParams.get("offset") || "0";
		const categoryId = searchParams.get("categoryId");

		let url = `${REMOTE_BASE}/products?limit=${limit}&offset=${offset}`;
		if (categoryId) {
			url += `&categoryId=${categoryId}`;
		}

		const res = await fetch(url, {
			method: "GET",
			headers: { "Content-Type": "application/json" },
		});

		const data = await res.json();
		return NextResponse.json(data, { status: res.status });
	} catch {
		return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
	}
}
