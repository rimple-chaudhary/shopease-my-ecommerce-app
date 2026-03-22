import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const loadCart = () => {
	try {
		const cart = localStorage.getItem("cart");
		return cart ? JSON.parse(cart) : {};
	} catch {
		return {};
	}
};

const saveCart = (items: Record<number, CartItem>) => {
	try {
		localStorage.setItem("cart", JSON.stringify(items));
	} catch {}
};

export interface CartItem {
	id: number;
	title: string;
	price: number;
	images: string[];
	quantity: number;
}

interface CartState {
	items: Record<number, CartItem>;
}

const initialState: CartState = {
	items: {},
};

const cartSlice = createSlice({
	name: "cart",
	initialState,
	reducers: {
		addToCart: (state, action: PayloadAction<Omit<CartItem, "quantity"> & { quantity?: number }>) => {
			const { id, title, price, images, quantity = 1 } = action.payload;
			if (state.items[id]) {
				state.items[id].quantity += quantity;
			} else {
				state.items[id] = { id, title, price, images, quantity };
			}
			saveCart(state.items);
		},
		removeFromCart: (state, action: PayloadAction<number>) => {
			delete state.items[action.payload];
			saveCart(state.items);
		},
		updateQuantity: (state, action: PayloadAction<{ id: number; quantity: number }>) => {
			const { id, quantity } = action.payload;
			if (state.items[id]) {
				if (quantity <= 0) {
					delete state.items[id];
				} else {
					state.items[id].quantity = quantity;
				}
				saveCart(state.items);
			}
		},
		clearCart: (state) => {
			state.items = {};
			saveCart(state.items);
		},
		loadCartFromStorage: (state) => {
			state.items = loadCart();
		},
	},
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, loadCartFromStorage } = cartSlice.actions;
export default cartSlice.reducer;
