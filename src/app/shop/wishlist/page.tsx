"use client";

import { ProductImage } from "@/components/products/ProductImage";
import { addToCart } from "@/features/cart/cartSlice";
import { removeFromWishlist } from "@/features/wishlist/wishlistSlice";
import { useGetProductsByIdsQuery } from "@/services/productApi";
import { RootState } from "@/store/store";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

export default function WishlistPage() {
	const { items: wishlistItems, hydrated } = useSelector((state: RootState) => state.wishlist);
	const dispatch = useDispatch();
	const { data: products, isLoading, error } = useGetProductsByIdsQuery(wishlistItems, { skip: wishlistItems.length === 0 });

	const wishlistProducts = products?.filter((product) => wishlistItems.includes(product.id)) || [];

	if (!hydrated || isLoading) {
		return (
			<div className="min-h-screen py-10">
				<div className="max-w-6xl mx-auto px-4">
					<h1 className="text-2xl font-bold text-gray-900 mb-8">Wishlist</h1>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{[...Array(3)].map((_, i) => (
							<div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm">
								<div className="bg-gray-100 h-52 animate-pulse" />
								<div className="p-4 space-y-3">
									<div className="h-4 bg-gray-100 rounded-full animate-pulse w-3/4" />
									<div className="h-3 bg-gray-100 rounded-full animate-pulse w-1/3" />
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="min-h-[60vh] flex items-center justify-center px-4 text-center">
				<div>
					<h1 className="text-xl font-semibold text-gray-900 mb-2">Unable to load your wishlist</h1>
					<p className="text-gray-500 text-sm">Your saved items are safe. Please try refreshing the page.</p>
				</div>
			</div>
		);
	}

	if (wishlistProducts.length === 0) {
		return (
			<div className="min-h-[60vh] flex items-center justify-center px-4">
				<div className="text-center">
					<div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-5">
						<svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
						</svg>
					</div>
					<h2 className="text-lg font-semibold text-gray-900 mb-2">Your wishlist is empty</h2>
					<p className="text-gray-500 text-sm mb-6">Save items you love for later.</p>
					<Link href="/shop" className="inline-block bg-indigo-600 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-indigo-700 transition-colors">
						Browse Products
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen py-10">
			<div className="max-w-6xl mx-auto px-4">
				<div className="mb-8">
					<h1 className="text-2xl font-bold text-gray-900 mb-1">Wishlist</h1>
					<p className="text-gray-500 text-sm">{wishlistProducts.length} {wishlistProducts.length === 1 ? "item" : "items"} saved</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{wishlistProducts.map((product) => (
						<div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
							<div className="relative h-52 bg-gray-100 overflow-hidden">
								<ProductImage src={product.images?.[0]} alt={product.title} className="group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
							</div>
							<div className="p-5">
								<Link href={`/shop/product/${product.id}`}>
									<h3 className="font-semibold text-gray-900 mb-1 hover:text-indigo-600 transition-colors line-clamp-1">{product.title}</h3>
								</Link>
								<p className="text-lg font-bold text-gray-900 mb-4">${product.price}</p>
								<div className="flex gap-2">
									<button
										onClick={() => {
											dispatch(addToCart({ id: product.id, title: product.title, price: product.price, images: product.images, quantity: 1 }));
											toast.success("Added to cart");
										}}
										className="flex-1 bg-indigo-600 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors"
									>
										Add to Cart
									</button>
									<button
										onClick={() => {
											dispatch(removeFromWishlist(product.id));
											toast.info("Removed from wishlist");
										}}
										aria-label={`Remove ${product.title} from wishlist`}
										className="w-11 h-11 flex items-center justify-center border border-gray-200 rounded-xl text-red-500 hover:bg-red-50 hover:border-red-200 transition-colors"
									>
										<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
										</svg>
									</button>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
