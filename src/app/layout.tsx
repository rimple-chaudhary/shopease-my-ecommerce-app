import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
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
	title: "E-Commerce Store",
	description: "Simple e-commerce web application",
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
