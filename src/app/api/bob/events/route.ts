import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
	try {
		const { searchParams } = new URL(req.url);
		const qs = searchParams.toString();
		const res = await fetch(
			`https://staging-backend.thebobproject.co/api/public/v2/event/list?${qs}`,
			{
				method: "GET",
				headers: { "Content-Type": "application/json" },
			}
		);

		const data = await res.json();
		return NextResponse.json(data, { status: res.status });
	} catch {
		return NextResponse.json({ error: "Failed to fetch events" }, { status: 500 });
	}
}
