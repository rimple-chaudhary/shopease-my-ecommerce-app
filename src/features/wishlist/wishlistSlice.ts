import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const loadWishlist = () => {
	try {
		const wishlist = localStorage.getItem("wishlist");
		return wishlist ? JSON.parse(wishlist) : [];
	} catch {
		return [];
	}
};

const saveWishlist = (items: number[]) => {
	try {
		localStorage.setItem("wishlist", JSON.stringify(items));
	} catch {}
};

interface WishlistState {
	items: number[]; // product ids
}

const initialState: WishlistState = {
	items: [],
};

const wishlistSlice = createSlice({
	name: "wishlist",
	initialState,
	reducers: {
		addToWishlist: (state, action: PayloadAction<number>) => {
			if (!state.items.includes(action.payload)) {
				state.items.push(action.payload);
			}
			saveWishlist(state.items);
		},
		removeFromWishlist: (state, action: PayloadAction<number>) => {
			state.items = state.items.filter((id) => id !== action.payload);
			saveWishlist(state.items);
		},
		clearWishlist: (state) => {
			state.items = [];
			saveWishlist(state.items);
		},
		loadWishlistFromStorage: (state) => {
			state.items = loadWishlist();
		},
	},
});

export const { addToWishlist, removeFromWishlist, clearWishlist, loadWishlistFromStorage } = wishlistSlice.actions;
export default wishlistSlice.reducer;
