import { sampleProducts } from "@/data/sampleCatalogue";
import { badRequest, fetchCatalogue, parseInteger } from "@/lib/catalogueApi";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
	const id = parseInteger((await params).id, 1);
	if (id === null) return badRequest("Product id must be a positive whole number");

	return fetchCatalogue(
		`/products/${id}`,
		sampleProducts.find((product) => product.id === id)
	);
}
