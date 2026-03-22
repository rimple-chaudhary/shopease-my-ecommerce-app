"use client";

import { loadCartFromStorage } from "@/features/cart/cartSlice";
import { loadWishlistFromStorage } from "@/features/wishlist/wishlistSlice";
import { store } from "@/store/store";
import { ReactNode, useEffect } from "react";
import { Provider, useDispatch } from "react-redux";

function StoreInitializer() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(loadCartFromStorage());
    dispatch(loadWishlistFromStorage());
  }, [dispatch]);
  return null;
}

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <Provider store={store}>
      <StoreInitializer />
      {children}
    </Provider>
  );
}
