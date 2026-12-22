import { bobNotConfigured, bobUnavailable, fetchBob, isBobConfigured } from "@/lib/bobApi";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
	if (!isBobConfigured()) return bobNotConfigured();

	const result = await fetchBob(`/api/public/v2/event/list?${req.nextUrl.searchParams}`);
	return result ? NextResponse.json(result.data, { status: result.status }) : bobUnavailable();
}
