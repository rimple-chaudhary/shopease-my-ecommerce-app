import cartReducer from "@/features/cart/cartSlice";
import wishlistReducer from "@/features/wishlist/wishlistSlice";
import { productApi } from "@/services/productApi";
import { configureStore } from "@reduxjs/toolkit";

export const makeStore = () =>
	configureStore({
		reducer: {
			[productApi.reducerPath]: productApi.reducer,
			cart: cartReducer,
			wishlist: wishlistReducer,
		},
		middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(productApi.middleware),
	});

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
