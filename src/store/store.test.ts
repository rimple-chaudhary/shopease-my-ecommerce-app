import { addToCart, clearCart, removeFromCart, selectCartCount, selectCartSubtotal, updateQuantity } from "@/features/cart/cartSlice";
import { addToWishlist, removeFromWishlist } from "@/features/wishlist/wishlistSlice";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { startPersistence } from "./persistence";
import { makeStore } from "./store";

const shirt = { id: 1, title: "Shirt", price: 20, images: [] };
const mug = { id: 2, title: "Mug", price: 7.5, images: [] };

const saved = new Map<string, string>();
beforeEach(() => {
	saved.clear();
	vi.stubGlobal("localStorage", {
		getItem: (key: string) => saved.get(key) ?? null,
		setItem: (key: string, value: string) => void saved.set(key, value),
	});
});

describe("cart", () => {
	it("merges repeat adds and totals the items", () => {
		const store = makeStore();
		store.dispatch(addToCart(shirt));
		store.dispatch(addToCart({ ...shirt, quantity: 2 }));
		store.dispatch(addToCart(mug));

		expect(selectCartCount(store.getState())).toBe(4);
		expect(selectCartSubtotal(store.getState())).toBe(67.5);
	});

	it("removes an item when its quantity reaches zero", () => {
		const store = makeStore();
		store.dispatch(addToCart(shirt));
		store.dispatch(updateQuantity({ id: 1, quantity: 0 }));
		expect(store.getState().cart.items).toEqual({});
	});

	it("ignores quantity updates for items that are not in the cart", () => {
		const store = makeStore();
		store.dispatch(updateQuantity({ id: 99, quantity: 3 }));
		expect(store.getState().cart.items).toEqual({});
	});

	it("removes one item and clears the rest", () => {
		const store = makeStore();
		store.dispatch(addToCart(shirt));
		store.dispatch(addToCart(mug));
		store.dispatch(removeFromCart(1));
		expect(Object.keys(store.getState().cart.items)).toEqual(["2"]);
		store.dispatch(clearCart());
		expect(selectCartCount(store.getState())).toBe(0);
	});
});

describe("wishlist", () => {
	it("does not add the same product twice", () => {
		const store = makeStore();
		store.dispatch(addToWishlist(5));
		store.dispatch(addToWishlist(5));
		expect(store.getState().wishlist.items).toEqual([5]);
		store.dispatch(removeFromWishlist(5));
		expect(store.getState().wishlist.items).toEqual([]);
	});
});

describe("persistence", () => {
	it("restores the cart and wishlist in a new session", () => {
		const first = makeStore();
		startPersistence(first);
		first.dispatch(addToCart({ ...shirt, quantity: 3 }));
		first.dispatch(addToWishlist(2));

		const second = makeStore();
		expect(second.getState().cart.hydrated).toBe(false);
		startPersistence(second);
		expect(second.getState().cart).toEqual({ items: { 1: { ...shirt, quantity: 3 } }, hydrated: true });
		expect(second.getState().wishlist.items).toEqual([2]);
	});

	it.each(["not json", "[]", '{"1":{"id":1}}', "null"])("starts empty when the saved cart is %s", (value) => {
		saved.set("cart", value);
		const store = makeStore();
		startPersistence(store);
		expect(store.getState().cart).toEqual({ items: {}, hydrated: true });
	});

	it("stops saving after unsubscribe", () => {
		const store = makeStore();
		startPersistence(store)();
		store.dispatch(addToCart(shirt));
		expect(saved.has("cart")).toBe(false);
	});
});
