"use client";

import { clearCart, loadCartFromStorage } from "@/features/cart/cartSlice";
import { RootState } from "@/store/store";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

export default function CheckoutPage() {
	const cartItems = useSelector((state: RootState) => state.cart.items);
	const dispatch = useDispatch();
	const router = useRouter();
	const [form, setForm] = useState({ name: "", email: "", address: "" });
	const [loaded, setLoaded] = useState(false);
	const [ordered, setOrdered] = useState(false);

	useEffect(() => {
		dispatch(loadCartFromStorage());
		setLoaded(true);
	}, [dispatch]);

	const items = Object.values(cartItems);
	const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		dispatch(clearCart());
		setOrdered(true);
		toast.success("Order placed successfully!");
	};

	if (!loaded) {
		return (
			<div className="min-h-screen py-10">
				<div className="max-w-5xl mx-auto px-4">
					<h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h1>
					<div className="animate-pulse space-y-4">
						<div className="h-20 bg-white rounded-xl shadow-sm" />
						<div className="h-20 bg-white rounded-xl shadow-sm" />
						<div className="h-40 bg-white rounded-xl shadow-sm" />
					</div>
				</div>
			</div>
		);
	}

	if (ordered) {
		return (
			<div className="min-h-[70vh] flex items-center justify-center px-4">
				<div className="bg-white rounded-2xl shadow-sm p-10 text-center max-w-md w-full">
					<div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5">
						<svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
						</svg>
					</div>
					<h1 className="text-2xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
					<p className="text-gray-500 text-sm mb-8">Thank you for your purchase. Your order has been placed successfully.</p>
					<button onClick={() => router.push("/shop")} className="bg-indigo-600 text-white px-8 py-2.5 rounded-full hover:bg-indigo-700 transition-colors font-medium text-sm">
						Continue Shopping
					</button>
				</div>
			</div>
		);
	}

	if (items.length === 0) {
		return (
			<div className="min-h-[60vh] flex items-center justify-center px-4">
				<div className="text-center">
					<p className="text-gray-500 text-sm mb-4">Your cart is empty</p>
					<Link href="/shop" className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">
						Browse products
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen py-10">
			<div className="max-w-5xl mx-auto px-4">
				<h1 className="text-2xl font-bold text-gray-900 mb-8">Checkout</h1>

				<div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
					{/* Shipping Form */}
					<div className="lg:col-span-3">
						<div className="bg-white rounded-2xl shadow-sm p-6">
							<h2 className="text-lg font-semibold text-gray-900 mb-5">Shipping Information</h2>
							<form onSubmit={handleSubmit} className="space-y-5">
								<div>
									<label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
									<input
										id="name"
										type="text"
										value={form.name}
										onChange={(e) => setForm({ ...form, name: e.target.value })}
										placeholder="John Doe"
										className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white transition-all text-sm"
										required
									/>
								</div>
								<div>
									<label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
									<input
										id="email"
										type="email"
										value={form.email}
										onChange={(e) => setForm({ ...form, email: e.target.value })}
										placeholder="john@example.com"
										className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white transition-all text-sm"
										required
									/>
								</div>
								<div>
									<label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1.5">Shipping Address</label>
									<textarea
										id="address"
										value={form.address}
										onChange={(e) => setForm({ ...form, address: e.target.value })}
										placeholder="123 Main St, City, State, ZIP"
										className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white transition-all resize-none text-sm"
										rows={3}
										required
									/>
								</div>
								<button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition-colors font-semibold text-sm">
									Place Order - ${subtotal.toFixed(2)}
								</button>
							</form>
						</div>
					</div>

					{/* Order Summary */}
					<div className="lg:col-span-2">
						<div className="bg-white rounded-2xl shadow-sm p-6 lg:sticky lg:top-24">
							<h2 className="text-lg font-semibold text-gray-900 mb-4">
								Order Summary
								<span className="text-sm font-normal text-gray-500 ml-2">({items.length} {items.length === 1 ? "item" : "items"})</span>
							</h2>

							<div className="divide-y divide-gray-50 max-h-80 overflow-y-auto">
								{items.map((item) => (
									<div key={item.id} className="flex items-center gap-3 py-3">
										<div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
											<Image src={item.images[0]} alt={item.title} fill className="object-cover" sizes="48px" />
										</div>
										<div className="flex-1 min-w-0">
											<p className="text-sm font-medium text-gray-900 truncate">{item.title}</p>
											<p className="text-xs text-gray-500">Qty: {item.quantity}</p>
										</div>
										<p className="text-sm font-semibold text-gray-900 flex-shrink-0">${(item.price * item.quantity).toFixed(2)}</p>
									</div>
								))}
							</div>

							<div className="border-t border-gray-100 mt-4 pt-4 space-y-2 text-sm">
								<div className="flex justify-between text-gray-600">
									<span>Subtotal</span>
									<span>${subtotal.toFixed(2)}</span>
								</div>
								<div className="flex justify-between text-gray-600">
									<span>Shipping</span>
									<span className="text-green-600 font-medium">Free</span>
								</div>
								<div className="flex justify-between font-semibold text-gray-900 text-base pt-2 border-t border-gray-100">
									<span>Total</span>
									<span>${subtotal.toFixed(2)}</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
