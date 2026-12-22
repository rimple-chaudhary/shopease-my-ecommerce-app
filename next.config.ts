import type { NextConfig } from "next";
import { OPTIMIZED_IMAGE_HOSTS } from "./src/config/images";

const nextConfig: NextConfig = {
	poweredByHeader: false,
	images: {
		remotePatterns: OPTIMIZED_IMAGE_HOSTS.map((hostname) => ({ protocol: "https", hostname })),
	},
};

export default nextConfig;
