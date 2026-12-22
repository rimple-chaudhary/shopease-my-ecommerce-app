import { NextResponse } from "next/server";

const BASE_URL = process.env.CATALOGUE_API_BASE_URL || "https://api.escuelajs.co/api/v1";

const TIMEOUT_MS = 6000;

const notFound = () => NextResponse.json({ error: "Not found" }, { status: 404 });

/**
 * Forwards a GET to the catalogue API. When the API is down, answers with
 * `sample` instead and says so in the X-Catalogue-Source header.
 */
export async function fetchCatalogue(path: string, sample: unknown, params?: URLSearchParams) {
	const query = params?.size ? `?${params}` : "";

	try {
		const res = await fetch(`${BASE_URL}${path}${query}`, {
			headers: { Accept: "application/json" },
			signal: AbortSignal.timeout(TIMEOUT_MS),
		});
		if (res.ok) return NextResponse.json(await res.json());
		// The API answers 400 for an unknown id, so client errors all read as "not found".
		if (res.status < 500) return notFound();
		console.error(`Catalogue API answered ${res.status}. Serving the sample catalogue.`);
	} catch (error) {
		console.error("Catalogue API unreachable. Serving the sample catalogue.", error);
	}

	return sample === undefined
		? notFound()
		: NextResponse.json(sample, { headers: { "X-Catalogue-Source": "sample" } });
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
