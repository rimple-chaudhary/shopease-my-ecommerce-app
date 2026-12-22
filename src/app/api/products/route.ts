import { badRequest, fetchCatalogue, parseInteger } from "@/lib/catalogueApi";
import { NextRequest } from "next/server";

const DEFAULT_LIMIT = 12;
const MAX_LIMIT = 50;

export async function GET(req: NextRequest) {
	const { searchParams } = req.nextUrl;
	const limit = parseInteger(searchParams.get("limit") ?? String(DEFAULT_LIMIT), 1);
	const offset = parseInteger(searchParams.get("offset") ?? "0");
	if (limit === null || offset === null) return badRequest("limit and offset must be whole numbers");

	const params = new URLSearchParams({ limit: String(Math.min(limit, MAX_LIMIT)), offset: String(offset) });

	const rawCategoryId = searchParams.get("categoryId");
	if (rawCategoryId !== null) {
		const categoryId = parseInteger(rawCategoryId, 1);
		if (categoryId === null) return badRequest("categoryId must be a positive whole number");
		params.set("categoryId", String(categoryId));
	}

	return fetchCatalogue("/products", params);
}
