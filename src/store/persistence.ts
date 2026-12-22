import { CartItem, CartItems, hydrateCart } from "@/features/cart/cartSlice";
import { hydrateWishlist } from "@/features/wishlist/wishlistSlice";
import { readStorage, writeStorage } from "@/lib/storage";
import type { AppStore } from "./store";

const CART_KEY = "cart";
const WISHLIST_KEY = "wishlist";

const isCartItem = (value: unknown): value is CartItem => {
	const item = value as CartItem | null;
	return (
		typeof item === "object" &&
		item !== null &&
		typeof item.id === "number" &&
		typeof item.title === "string" &&
		typeof item.price === "number" &&
		Array.isArray(item.images) &&
		Number.isInteger(item.quantity) &&
		item.quantity > 0
	);
};

const isCartItems = (value: unknown): value is CartItems =>
	typeof value === "object" && value !== null && !Array.isArray(value) && Object.values(value).every(isCartItem);

const isIdList = (value: unknown): value is number[] => Array.isArray(value) && value.every(Number.isInteger);

/**
 * Loads the saved cart and wishlist into the store, then saves them whenever they
 * change. Lives outside the reducers so those stay pure. Returns an unsubscribe.
 */
export function startPersistence(store: AppStore): () => void {
	store.dispatch(hydrateCart(readStorage(CART_KEY, isCartItems, {})));
	store.dispatch(hydrateWishlist(readStorage(WISHLIST_KEY, isIdList, [])));

	let { cart, wishlist } = store.getState();

	return store.subscribe(() => {
		const next = store.getState();
		if (next.cart.items !== cart.items) writeStorage(CART_KEY, next.cart.items);
		if (next.wishlist.items !== wishlist.items) writeStorage(WISHLIST_KEY, next.wishlist.items);
		({ cart, wishlist } = next);
	});
}
