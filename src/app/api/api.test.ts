import { sampleProducts } from "@/data/sampleCatalogue";
import type { Product } from "@/services/productApi";
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { GET as getProduct } from "./products/[id]/route";
import { GET as getProducts } from "./products/route";

const upstream = vi.fn<typeof fetch>();
const products = (query: string) => getProducts(new NextRequest(`http://localhost/api/products${query}`));
const product = (id: string) => getProduct(new Request("http://localhost"), { params: Promise.resolve({ id }) });

beforeEach(() => {
	upstream.mockReset().mockResolvedValue(Response.json([]));
	vi.stubGlobal("fetch", upstream);
});

beforeEach(() => void vi.spyOn(console, "error").mockImplementation(() => {}));

describe("GET /api/products", () => {
	it("forwards paging and category", async () => {
		await products("?limit=12&offset=24&categoryId=3");
		expect(String(upstream.mock.calls[0][0])).toMatch(/\/products\?limit=12&offset=24&categoryId=3$/);
	});

	it("caps the page size", async () => {
		await products("?limit=5000");
		expect(String(upstream.mock.calls[0][0])).toContain("limit=50&");
	});

	it.each(["?limit=abc", "?limit=0", "?offset=-1", "?categoryId=1%26title%3Dx"])("rejects %s without calling upstream", async (query) => {
		expect((await products(query)).status).toBe(400);
		expect(upstream).not.toHaveBeenCalled();
	});

	it("serves the sample catalogue when upstream is down or fails", async () => {
		upstream.mockRejectedValueOnce(new Error("offline"));
		const offline = await products("?limit=12&offset=12");
		expect(offline.headers.get("x-catalogue-source")).toBe("sample");
		expect(await offline.json()).toEqual(sampleProducts.slice(12));

		upstream.mockResolvedValueOnce(new Response("<html>", { status: 503 }));
		const { id } = sampleProducts[0].category;
		const failing: Product[] = await (await products(`?categoryId=${id}`)).json();
		expect(failing).toHaveLength(4);
		expect(failing.every(({ category }) => category.id === id)).toBe(true);
	});
});

describe("GET /api/products/:id", () => {
	it("maps upstream's 400 for an unknown id to 404", async () => {
		upstream.mockResolvedValueOnce(Response.json({ name: "EntityNotFoundError" }, { status: 400 }));
		expect((await product("999")).status).toBe(404);
	});

	it("falls back to a sample product, or 404, when upstream is down", async () => {
		upstream.mockRejectedValue(new Error("offline"));
		const [sample] = sampleProducts;
		expect(await (await product(String(sample.id))).json()).toEqual(sample);
		expect((await product("1")).status).toBe(404);
	});

	it("rejects ids that are not numbers", async () => {
		expect((await product("../users")).status).toBe(400);
		expect(upstream).not.toHaveBeenCalled();
	});
});
