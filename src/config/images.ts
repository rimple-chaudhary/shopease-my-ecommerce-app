/**
 * Hosts the Next.js image optimizer may fetch from. Catalogue data comes from a
 * public API where anyone can submit an image URL, so other hosts are rendered
 * unoptimized instead of being proxied through our server.
 */
export const OPTIMIZED_IMAGE_HOSTS = ["i.imgur.com", "api.escuelajs.co", "placehold.co"];
