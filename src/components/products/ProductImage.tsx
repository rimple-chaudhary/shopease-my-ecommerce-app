"use client";

import { canOptimizeImage, PLACEHOLDER_IMAGE, resolveImageUrl } from "@/lib/images";
import Image from "next/image";
import { useState } from "react";

interface ProductImageProps {
	src?: string;
	alt: string;
	sizes: string;
	className?: string;
	priority?: boolean;
}

/** Fills its (positioned) parent. Shows a placeholder when the image is missing or fails to load. */
export function ProductImage({ src, alt, sizes, className = "", priority = false }: ProductImageProps) {
	const resolved = resolveImageUrl(src);
	const [failedSrc, setFailedSrc] = useState<string | null>(null);
	const current = failedSrc === resolved ? PLACEHOLDER_IMAGE : resolved;

	return (
		<Image
			src={current}
			alt={alt}
			fill
			sizes={sizes}
			loading={priority ? "eager" : "lazy"}
			unoptimized={!canOptimizeImage(current)}
			onError={() => setFailedSrc(resolved)}
			className={`object-cover ${className}`}
		/>
	);
}
