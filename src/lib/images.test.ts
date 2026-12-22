import { describe, expect, it } from "vitest";
import { canOptimizeImage, PLACEHOLDER_IMAGE, resolveImageUrl } from "./images";

describe("resolveImageUrl", () => {
	it("unwraps URLs the API returns as a JSON-encoded array", () => {
		expect(resolveImageUrl('["https://i.imgur.com/a.jpeg"]')).toBe("https://i.imgur.com/a.jpeg");
	});

	it.each([undefined, null, "", "[]", "not a url", "javascript:alert(1)"])("falls back to the placeholder for %s", (raw) => {
		expect(resolveImageUrl(raw)).toBe(PLACEHOLDER_IMAGE);
	});
});

describe("canOptimizeImage", () => {
	it("only allows known hosts over https", () => {
		expect(canOptimizeImage("https://i.imgur.com/a.jpeg")).toBe(true);
		expect(canOptimizeImage("http://i.imgur.com/a.jpeg")).toBe(false);
		expect(canOptimizeImage("https://internal.example/a.jpeg")).toBe(false);
	});
});
