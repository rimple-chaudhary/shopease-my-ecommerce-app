"use client";

import { startPersistence } from "@/store/persistence";
import { makeStore } from "@/store/store";
import { ReactNode, useEffect, useState } from "react";
import { Provider } from "react-redux";

export function Providers({ children }: { children: ReactNode }) {
	// One store per app instance, so server renders never share state between requests.
	const [store] = useState(makeStore);

	useEffect(() => startPersistence(store), [store]);

	return <Provider store={store}>{children}</Provider>;
}
