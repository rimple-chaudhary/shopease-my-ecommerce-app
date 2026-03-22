"use client";

import Link from "next/link";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
	return (
		<div className="min-h-[60vh] flex items-center justify-center px-4">
			<div className="max-w-md w-full bg-white rounded-2xl shadow-sm p-8 text-center">
				<div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-5">
					<svg className="w-7 h-7 text-red-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
					</svg>
				</div>
				<h1 className="text-xl font-bold text-gray-900 mb-2">Something went wrong</h1>
				<p className="text-gray-500 text-sm mb-6">{error?.message || "An unexpected error occurred."}</p>
				<div className="flex items-center justify-center gap-3">
					<button onClick={reset} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-full transition-colors">
						Try again
					</button>
					<Link href="/" className="px-5 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-medium rounded-full transition-colors">
						Home
					</Link>
				</div>
			</div>
		</div>
	);
}
