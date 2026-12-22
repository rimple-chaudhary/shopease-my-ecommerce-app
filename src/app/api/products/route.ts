import { sampleProducts } from "@/data/sampleCatalogue";
import { badRequest, fetchCatalogue, parseInteger } from "@/lib/catalogueApi";
import { NextRequest } from "next/server";

const DEFAULT_LIMIT = 12;
const MAX_LIMIT = 50;

export async function GET(req: NextRequest) {
	const { searchParams } = req.nextUrl;
	const requestedLimit = parseInteger(searchParams.get("limit") ?? String(DEFAULT_LIMIT), 1);
	const offset = parseInteger(searchParams.get("offset") ?? "0");
	if (requestedLimit === null || offset === null) return badRequest("limit and offset must be whole numbers");

	const limit = Math.min(requestedLimit, MAX_LIMIT);
	const params = new URLSearchParams({ limit: String(limit), offset: String(offset) });
	let samples = sampleProducts;

	const rawCategoryId = searchParams.get("categoryId");
	if (rawCategoryId !== null) {
		const categoryId = parseInteger(rawCategoryId, 1);
		if (categoryId === null) return badRequest("categoryId must be a positive whole number");
		params.set("categoryId", String(categoryId));
		samples = samples.filter(({ category }) => category.id === categoryId);
	}

	return fetchCatalogue("/products", samples.slice(offset, offset + limit), params);
}
