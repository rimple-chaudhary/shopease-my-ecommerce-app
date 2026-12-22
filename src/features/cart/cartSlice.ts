import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface CartItem {
	id: number;
	title: string;
	price: number;
	images: string[];
	quantity: number;
}

export type CartItems = Record<number, CartItem>;

interface CartState {
	items: CartItems;
	/** False until the saved cart has been read from localStorage, so pages don't flash "empty". */
	hydrated: boolean;
}

const initialState: CartState = {
	items: {},
	hydrated: false,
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
		},
		removeFromCart: (state, action: PayloadAction<number>) => {
			delete state.items[action.payload];
		},
		updateQuantity: (state, action: PayloadAction<{ id: number; quantity: number }>) => {
			const { id, quantity } = action.payload;
			if (!state.items[id]) return;
			if (quantity <= 0) {
				delete state.items[id];
			} else {
				state.items[id].quantity = quantity;
			}
		},
		clearCart: (state) => {
			state.items = {};
		},
		hydrateCart: (state, action: PayloadAction<CartItems>) => {
			state.items = action.payload;
			state.hydrated = true;
		},
	},
	selectors: {
		selectCartCount: (state) => Object.values(state.items).reduce((total, item) => total + item.quantity, 0),
		selectCartSubtotal: (state) => Object.values(state.items).reduce((sum, item) => sum + item.price * item.quantity, 0),
	},
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, hydrateCart } = cartSlice.actions;
export const { selectCartCount, selectCartSubtotal } = cartSlice.selectors;
export default cartSlice.reducer;
