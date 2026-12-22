"use client";

import { addToCart, removeFromCart, updateQuantity } from "@/features/cart/cartSlice";
import { addToWishlist, removeFromWishlist } from "@/features/wishlist/wishlistSlice";
import { ProductImage } from "./ProductImage";
import { Product } from "@/services/productApi";
import { RootState } from "@/store/store";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

interface ProductCardProps {
	product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
	const dispatch = useDispatch();
	const cartItem = useSelector((state: RootState) => state.cart.items[product.id]);
	const isInWishlist = useSelector((state: RootState) => state.wishlist.items.includes(product.id));
	const quantity = cartItem?.quantity || 0;

	const handleAddToCart = () => {
		dispatch(addToCart({ id: product.id, title: product.title, price: product.price, images: product.images, quantity: 1 }));
		toast.success("Added to cart");
	};

	const handleWishlistToggle = () => {
		if (isInWishlist) {
			dispatch(removeFromWishlist(product.id));
			toast.info("Removed from wishlist");
		} else {
			dispatch(addToWishlist(product.id));
			toast.success("Added to wishlist");
		}
	};

	return (
		<div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
			<div className="relative h-52 w-full bg-gray-100 overflow-hidden">
				<ProductImage src={product.images?.[0]} alt={product.title} className="group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" />
				<button
					onClick={handleWishlistToggle}
					aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
					aria-pressed={isInWishlist}
					className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-sm ${
						isInWishlist ? "bg-red-500 text-white" : "bg-white/90 text-gray-400 hover:text-red-500"
					}`}
				>
					<svg className="w-4 h-4" fill={isInWishlist ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
					</svg>
				</button>
			</div>

			<div className="p-4">
				<span className="text-xs font-medium text-indigo-600 mb-1 block">{product.category?.name || "Uncategorized"}</span>

				<Link href={`/shop/product/${product.id}`} className="block">
					<h3 className="font-semibold text-base text-gray-900 line-clamp-1 mb-1 hover:text-indigo-600 transition-colors">{product.title}</h3>
				</Link>

				<p className="text-sm text-gray-500 line-clamp-2 mb-4 leading-relaxed">{product.description}</p>

				<div className="flex items-center justify-between">
					<span className="text-lg font-bold text-gray-900">${product.price}</span>
					{quantity > 0 ? (
						<div className="flex items-center bg-indigo-50 rounded-full">
							<button
								onClick={() => {
									if (quantity === 1) {
										dispatch(removeFromCart(product.id));
										toast.info("Removed from cart");
									} else {
										dispatch(updateQuantity({ id: product.id, quantity: quantity - 1 }));
									}
								}}
								aria-label="Decrease quantity"
								className="w-8 h-8 flex items-center justify-center text-indigo-600 hover:bg-indigo-100 rounded-full transition-colors text-sm font-medium"
							>
								-
							</button>
							<span className="w-8 text-center text-sm font-semibold text-indigo-700">{quantity}</span>
							<button
								onClick={() => dispatch(updateQuantity({ id: product.id, quantity: quantity + 1 }))}
								aria-label="Increase quantity"
								className="w-8 h-8 flex items-center justify-center text-indigo-600 hover:bg-indigo-100 rounded-full transition-colors text-sm font-medium"
							>
								+
							</button>
						</div>
					) : (
						<button onClick={handleAddToCart} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium rounded-full transition-colors">
							Add to Cart
						</button>
					)}
				</div>
			</div>
		</div>
	);
};
