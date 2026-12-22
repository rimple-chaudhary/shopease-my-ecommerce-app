import { NextResponse } from "next/server";

const BASE_URL = process.env.CATALOGUE_API_BASE_URL || "https://api.escuelajs.co/api/v1";

/** Forwards a GET to the catalogue API and normalises its failures. */
export async function fetchCatalogue(path: string, params?: URLSearchParams) {
	const query = params?.size ? `?${params}` : "";

	try {
		const res = await fetch(`${BASE_URL}${path}${query}`, { headers: { Accept: "application/json" } });
		if (!res.ok) {
			// The upstream answers 400 for an unknown id, so client errors all read as "not found".
			const notFound = res.status < 500;
			return NextResponse.json(
				{ error: notFound ? "Not found" : "Catalogue service unavailable" },
				{ status: notFound ? 404 : 502 }
			);
		}
		return NextResponse.json(await res.json());
	} catch {
		return NextResponse.json({ error: "Catalogue service unavailable" }, { status: 502 });
	}
}

export function badRequest(error: string) {
	return NextResponse.json({ error }, { status: 400 });
}

/** Parses a non-negative integer query value. Returns null when it is not one. */
export function parseInteger(value: string, min = 0): number | null {
	if (!/^\d+$/.test(value)) return null;
	const parsed = Number(value);
	return Number.isSafeInteger(parsed) && parsed >= min ? parsed : null;
}
