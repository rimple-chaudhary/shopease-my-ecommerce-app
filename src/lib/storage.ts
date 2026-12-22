/** Reads JSON from localStorage, returning `fallback` if it is missing, corrupt or the wrong shape. */
export function readStorage<T>(key: string, isValid: (value: unknown) => value is T, fallback: T): T {
	try {
		const raw = localStorage.getItem(key);
		if (raw === null) return fallback;
		const value: unknown = JSON.parse(raw);
		return isValid(value) ? value : fallback;
	} catch {
		return fallback;
	}
}

export function writeStorage(key: string, value: unknown): void {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch {
		// Storage can be full or blocked (private browsing). The in-memory state still works.
	}
}
