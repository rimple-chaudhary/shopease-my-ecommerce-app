import { OPTIMIZED_IMAGE_HOSTS } from "@/config/images";

export const PLACEHOLDER_IMAGE = "/placeholder.svg";
const SAMPLE_IMAGE = /^\/samples\/[a-z-]+\.svg$/;

/** Returns a usable image URL, falling back to the local placeholder. */
export function resolveImageUrl(raw?: string | null): string {
	// The upstream API sometimes returns a JSON-encoded array as a single string, e.g. `["https://…"]`.
	const candidate = raw?.replace(/[[\]"\\]/g, "").trim();
	if (!candidate) return PLACEHOLDER_IMAGE;
	if (SAMPLE_IMAGE.test(candidate)) return candidate;

	try {
		const { protocol } = new URL(candidate);
		return protocol === "https:" || protocol === "http:" ? candidate : PLACEHOLDER_IMAGE;
	} catch {
		return PLACEHOLDER_IMAGE;
	}
}

export function canOptimizeImage(src: string): boolean {
	try {
		const { protocol, hostname } = new URL(src);
		return protocol === "https:" && OPTIMIZED_IMAGE_HOSTS.includes(hostname);
	} catch {
		return false;
	}
}
