"use client";

import { RootState } from "@/store/store";
import Link from "next/link";
import { useSelector } from "react-redux";

export default function Header() {
	const cartItems = useSelector((state: RootState) => Object.values(state.cart.items));
	const wishlistItems = useSelector((state: RootState) => state.wishlist.items);

	const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
	const wishlistCount = wishlistItems.length;

	return (
		<header className="bg-white sticky top-0 z-50 border-b border-gray-200/60 shadow-sm">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-16">
					<Link href="/" className="text-xl font-bold text-gray-900 tracking-tight">
						ShopEase
					</Link>

					<nav className="flex items-center gap-1">
						<Link href="/shop" className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2 rounded-full text-sm font-medium transition-colors">
							Shop
						</Link>

						<Link href="/shop/wishlist" className="relative text-gray-600 hover:text-gray-900 hover:bg-gray-100 p-2.5 rounded-full transition-colors">
							<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
							</svg>
							{wishlistCount > 0 && (
								<span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full h-[18px] min-w-[18px] flex items-center justify-center px-1">
									{wishlistCount}
								</span>
							)}
						</Link>

						<Link href="/shop/cart" className="relative text-gray-600 hover:text-gray-900 hover:bg-gray-100 p-2.5 rounded-full transition-colors">
							<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
							</svg>
							{cartCount > 0 && (
								<span className="absolute -top-0.5 -right-0.5 bg-indigo-600 text-white text-[10px] font-bold rounded-full h-[18px] min-w-[18px] flex items-center justify-center px-1">
									{cartCount}
								</span>
							)}
						</Link>
					</nav>
				</div>
			</div>
		</header>
	);
}
