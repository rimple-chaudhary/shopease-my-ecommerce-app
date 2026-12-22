import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "ShopEase",
	description: "Browse products, save favourites and check out. A demo storefront built with Next.js and Redux Toolkit.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
			<body className="min-h-full flex flex-col" suppressHydrationWarning={true}>
				<Providers>
					<Header />
					<main className="flex-1">{children}</main>
					<Footer />
					<ToastContainer position="bottom-right" autoClose={2000} hideProgressBar newestOnTop closeOnClick pauseOnHover={false} />
				</Providers>
			</body>
		</html>
	);
}
