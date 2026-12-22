import { sampleCategories } from "@/data/sampleCatalogue";
import { fetchCatalogue } from "@/lib/catalogueApi";

export async function GET() {
	return fetchCatalogue("/categories", sampleCategories);
}
