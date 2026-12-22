import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface WishlistState {
	items: number[]; // product ids
	hydrated: boolean;
}

const initialState: WishlistState = {
	items: [],
	hydrated: false,
};

const wishlistSlice = createSlice({
	name: "wishlist",
	initialState,
	reducers: {
		addToWishlist: (state, action: PayloadAction<number>) => {
			if (!state.items.includes(action.payload)) {
				state.items.push(action.payload);
			}
		},
		removeFromWishlist: (state, action: PayloadAction<number>) => {
			state.items = state.items.filter((id) => id !== action.payload);
		},
		hydrateWishlist: (state, action: PayloadAction<number[]>) => {
			state.items = action.payload;
			state.hydrated = true;
		},
	},
});

export const { addToWishlist, removeFromWishlist, hydrateWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
