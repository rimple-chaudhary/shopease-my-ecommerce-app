"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function BobLoginPage() {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError(null);

		// TODO: Remove this static check — only for demo/testing purposes
		if (email === "test@gmail.com" && password === "password") {
			setError("Upgrade Your Account");
			setLoading(false);
			return;
		}

		try {
			const res = await fetch("/api/bob/login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ type: "password", email, password }),
			});

			const data = await res.json();

			if (!res.ok || !data.success) {
				setError(data.message || "Login failed. Please try again.");
				return;
			}

			const role: string = (data.role ?? "").toLowerCase();

			if (role === "public member") {
				localStorage.setItem("bob_token", data.token);
				document.cookie = `bob_token=${data.token}; path=/`;
				router.push("/bob/events");
			} else if (role === "member") {
				setError("Upgrade Your Account");
			} else {
				setError(data.message || "Login failed. Please try again.");
			}
		} catch {
			setError("Network error. Please check your connection.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center py-12 px-4">
			<div className="w-full max-w-md">
				<div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
					<h1 className="text-2xl font-bold text-gray-900 mb-1">Sign In</h1>
					<p className="text-gray-500 text-sm mb-8">Enter your credentials to continue</p>

					{error && (
						<div className="mb-6 px-4 py-3 rounded-lg bg-red-50 border border-red-100 text-red-700 text-sm font-medium">
							{error}
						</div>
					)}

					<form onSubmit={handleSubmit} className="space-y-5">
						<div>
							<label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
								Email
							</label>
							<input
								id="email"
								type="email"
								required
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder="you@example.com"
								className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
							/>
						</div>

						<div>
							<label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
								Password
							</label>
							<input
								id="password"
								type="password"
								required
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								placeholder="••••••••"
								className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
							/>
						</div>

						<button
							type="submit"
							disabled={loading}
							className="w-full py-2.5 px-4 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
						>
							{loading ? "Signing in..." : "Sign In"}
						</button>
					</form>
				</div>
			</div>
		</div>
	);
}
