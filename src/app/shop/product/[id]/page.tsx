"use client";

import { ProductImage } from "@/components/products/ProductImage";
import { addToCart } from "@/features/cart/cartSlice";
import { addToWishlist, removeFromWishlist } from "@/features/wishlist/wishlistSlice";
import { useGetProductByIdQuery } from "@/services/productApi";
import { RootState } from "@/store/store";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

export default function ProductDetailPage() {
	const params = useParams();
	const productId = parseInt(params.id as string, 10);
	const [quantity, setQuantity] = useState(1);
	const dispatch = useDispatch();

	const { data: product, isLoading, error } = useGetProductByIdQuery(productId);
	const isInCart = useSelector((state: RootState) => !!state.cart.items[productId]);
	const isInWishlist = useSelector((state: RootState) => state.wishlist.items.includes(productId));

	const handleAddToCart = () => {
		if (product) {
			dispatch(addToCart({ id: product.id, title: product.title, price: product.price, images: product.images, quantity }));
			toast.success("Added to cart");
		}
	};

	const handleWishlistToggle = () => {
		if (isInWishlist) {
			dispatch(removeFromWishlist(productId));
			toast.info("Removed from wishlist");
		} else {
			dispatch(addToWishlist(productId));
			toast.success("Added to wishlist");
		}
	};

	if (isLoading) {
		return (
			<div className="min-h-screen py-10">
				<div className="max-w-5xl mx-auto px-4">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-10">
						<div className="bg-gray-200 rounded-2xl h-[450px] animate-pulse" />
						<div className="space-y-4 py-4">
							<div className="h-4 bg-gray-200 rounded-full animate-pulse w-1/4" />
							<div className="h-8 bg-gray-200 rounded-full animate-pulse w-3/4" />
							<div className="h-10 bg-gray-200 rounded-full animate-pulse w-1/3" />
							<div className="h-4 bg-gray-200 rounded-full animate-pulse" />
							<div className="h-4 bg-gray-200 rounded-full animate-pulse w-5/6" />
							<div className="h-12 bg-gray-200 rounded-xl animate-pulse mt-8" />
							<div className="h-12 bg-gray-200 rounded-xl animate-pulse" />
						</div>
					</div>
				</div>
			</div>
		);
	}

	if (error || !product) {
		return (
			<div className="min-h-[60vh] flex items-center justify-center px-4">
				<div className="text-center">
					<h1 className="text-xl font-semibold text-gray-900 mb-2">Product Not Found</h1>
					<p className="text-gray-500 text-sm mb-6">The product you&apos;re looking for doesn&apos;t exist.</p>
					<Link href="/shop" className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">
						Back to Shop
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen py-10">
			<div className="max-w-5xl mx-auto px-4">
				<Link href="/shop" className="inline-flex items-center gap-1.5 text-gray-500 hover:text-gray-900 text-sm mb-8 transition-colors">
					<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
					</svg>
					Back to Products
				</Link>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-10">
					<div className="space-y-3">
						<div className="relative h-[450px] w-full bg-white rounded-2xl overflow-hidden shadow-sm">
							<ProductImage src={product.images?.[0]} alt={product.title} sizes="(max-width: 768px) 100vw, 480px" priority />
						</div>
						{product.images && product.images.length > 1 && (
							<div className="flex gap-3">
								{product.images.slice(0, 4).map((img, idx) => (
									<div key={idx} className="relative h-20 w-20 bg-white rounded-xl overflow-hidden shadow-sm">
										<ProductImage src={img} alt={`${product.title}, view ${idx + 1}`} sizes="80px" />
									</div>
								))}
							</div>
						)}
					</div>

					<div className="flex flex-col py-2">
						<span className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-2">{product.category?.name || "Uncategorized"}</span>

						<h1 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">{product.title}</h1>

						<p className="text-3xl font-bold text-gray-900 mb-5">${product.price}</p>

						<p className="text-gray-500 text-sm leading-relaxed mb-8">{product.description}</p>

						<div className="space-y-3 mt-auto">
							{!isInCart && (
								<div className="flex items-center gap-3 mb-1">
									<span className="text-sm text-gray-600 font-medium">Quantity</span>
									<div className="flex items-center bg-gray-50 rounded-full">
										<button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity" className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-900 rounded-full hover:bg-gray-200 transition-colors">
											-
										</button>
										<span className="w-10 text-center text-sm font-semibold text-gray-900">{quantity}</span>
										<button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity" className="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-900 rounded-full hover:bg-gray-200 transition-colors">
											+
										</button>
									</div>
								</div>
							)}

							{isInCart ? (
								<Link href="/shop/cart" className="flex items-center justify-center gap-2 w-full py-3.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors text-sm">
									<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
									</svg>
									Go to Cart
								</Link>
							) : (
								<button onClick={handleAddToCart} className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors text-sm">
									Add to Cart
								</button>
							)}

							<button
								onClick={handleWishlistToggle}
								className={`w-full py-3.5 font-semibold rounded-xl transition-colors text-sm flex items-center justify-center gap-2 ${
									isInWishlist
										? "bg-red-50 text-red-600 hover:bg-red-100"
										: "bg-gray-50 text-gray-700 hover:bg-gray-100"
								}`}
							>
								<svg className="w-4 h-4" fill={isInWishlist ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
								</svg>
								{isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
							</button>
						</div>

						<div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-2 gap-4">
							<div className="flex items-center gap-2 text-xs text-gray-500">
								<svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
								</svg>
								Free shipping
							</div>
							<div className="flex items-center gap-2 text-xs text-gray-500">
								<svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182M2.985 19.644V14.65" />
								</svg>
								30-day returns
							</div>
							<div className="flex items-center gap-2 text-xs text-gray-500">
								<svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
								</svg>
								1-year warranty
							</div>
							<div className="flex items-center gap-2 text-xs text-gray-500">
								<svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
								</svg>
								Premium quality
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
