"use client";

import { clearCart, loadCartFromStorage, removeFromCart, updateQuantity } from "@/features/cart/cartSlice";
import { RootState } from "@/store/store";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

export default function CartPage() {
	const cartItems = useSelector((state: RootState) => state.cart.items);
	const dispatch = useDispatch();
	const router = useRouter();
	const [loaded, setLoaded] = useState(false);

	useEffect(() => {
		dispatch(loadCartFromStorage());
		setLoaded(true);
	}, [dispatch]);

	const items = Object.values(cartItems);
	const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

	if (!loaded) {
		return (
			<div className="min-h-screen py-10">
				<div className="max-w-5xl mx-auto px-4">
					<h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart</h1>
					<div className="animate-pulse space-y-4">
						{[...Array(3)].map((_, i) => (
							<div key={i} className="bg-white rounded-xl h-24 shadow-sm" />
						))}
					</div>
				</div>
			</div>
		);
	}

	if (items.length === 0) {
		return (
			<div className="min-h-[60vh] flex items-center justify-center px-4">
				<div className="text-center">
					<div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-5">
						<svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
						</svg>
					</div>
					<h2 className="text-lg font-semibold text-gray-900 mb-2">Your cart is empty</h2>
					<p className="text-gray-500 text-sm mb-6">Looks like you haven&apos;t added anything yet.</p>
					<Link href="/shop" className="inline-block bg-indigo-600 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-indigo-700 transition-colors">
						Browse Products
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen py-10">
			<div className="max-w-5xl mx-auto px-4">
				<h1 className="text-2xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
				<div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
					<div className="lg:col-span-3 space-y-3">
						{items.map((item) => (
							<div key={item.id} className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-4">
								<div className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
									<Image src={item.images[0]} alt={item.title} fill className="object-cover" sizes="80px" />
								</div>
								<div className="flex-1 min-w-0">
									<h3 className="font-semibold text-gray-900 text-sm truncate">{item.title}</h3>
									<p className="text-gray-500 text-sm mt-0.5">${item.price}</p>
									<div className="flex items-center mt-2 bg-indigo-50 rounded-full w-fit">
										<button
											onClick={() => {
												if (item.quantity === 1) {
													dispatch(removeFromCart(item.id));
													toast.info("Removed from cart");
												} else {
													dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
												}
											}}
											className="w-8 h-8 flex items-center justify-center text-indigo-600 hover:bg-indigo-100 rounded-full transition-colors"
										>
											-
										</button>
										<span className="w-8 text-center text-sm font-semibold text-indigo-700">{item.quantity}</span>
										<button
											onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
											className="w-8 h-8 flex items-center justify-center text-indigo-600 hover:bg-indigo-100 rounded-full transition-colors"
										>
											+
										</button>
									</div>
								</div>
								<div className="text-right flex-shrink-0">
									<p className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
									<button
										onClick={() => {
											dispatch(removeFromCart(item.id));
											toast.info("Removed from cart");
										}}
										className="text-red-500 hover:text-red-600 text-xs mt-1.5 transition-colors"
									>
										Remove
									</button>
								</div>
							</div>
						))}
						<button
							onClick={() => {
								dispatch(clearCart());
								toast.info("Cart cleared");
							}}
							className="text-sm text-red-500 hover:text-red-600 font-medium mt-2 transition-colors"
						>
							Clear Cart
						</button>
					</div>

					<div className="lg:col-span-2">
						<div className="bg-white rounded-xl p-6 shadow-sm lg:sticky lg:top-24">
							<h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
							<div className="space-y-3 text-sm">
								<div className="flex justify-between text-gray-600">
									<span>Subtotal ({items.length} {items.length === 1 ? "item" : "items"})</span>
									<span>${subtotal.toFixed(2)}</span>
								</div>
								<div className="flex justify-between text-gray-600">
									<span>Shipping</span>
									<span className="text-green-600 font-medium">Free</span>
								</div>
								<div className="border-t border-gray-100 pt-3 flex justify-between font-semibold text-gray-900 text-base">
									<span>Total</span>
									<span>${subtotal.toFixed(2)}</span>
								</div>
							</div>
							<button
								onClick={() => router.push("/shop/checkout")}
								className="w-full bg-indigo-600 text-white py-3 rounded-xl mt-6 hover:bg-indigo-700 transition-colors font-medium text-sm"
							>
								Proceed to Checkout
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
