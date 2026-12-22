"use client";

import { CategoryFilter } from "@/components/products/CategoryFilter";
import { ProductCard } from "@/components/products/ProductCard";
import { useGetCategoriesQuery, useGetProductsQuery } from "@/services/productApi";
import { useState } from "react";

const PAGE_SIZE = 12;

export default function ShopPage() {
	const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
	const [offset, setOffset] = useState(0);

	// isFetching, not isLoading: it is also true when the category or page changes, so
	// the previous results are never shown under the new filter.
	const {
		data: products = [],
		isFetching: productsLoading,
		error: productsError,
	} = useGetProductsQuery({ limit: PAGE_SIZE, offset, categoryId: selectedCategoryId ?? undefined });

	const { data: categories = [], isLoading: categoriesLoading, error: categoriesError } = useGetCategoriesQuery();

	const handleCategoryChange = (categoryId: number | null) => {
		setSelectedCategoryId(categoryId);
		setOffset(0);
	};

	if (categoriesError) {
		return (
			<div className="flex items-center justify-center min-h-[60vh]">
				<div className="text-center">
					<h1 className="text-xl font-semibold text-gray-900 mb-2">Unable to load categories</h1>
					<p className="text-gray-500 text-sm">Please try refreshing the page</p>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen py-8">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="mb-8">
					<h1 className="text-3xl font-bold text-gray-900 mb-1">Products</h1>
					<p className="text-gray-500 text-sm">Discover our curated collection</p>
				</div>

				{categoriesLoading ? (
					<div className="flex gap-2 mb-8">
						{[...Array(5)].map((_, i) => (
							<div key={i} className="h-10 w-24 bg-white rounded-full animate-pulse" />
						))}
					</div>
				) : (
					<CategoryFilter categories={categories} selectedCategoryId={selectedCategoryId} onCategoryChange={handleCategoryChange} isLoading={productsLoading} />
				)}

				{productsLoading ? (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
						{[...Array(8)].map((_, i) => (
							<div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm">
								<div className="bg-gray-100 h-52 animate-pulse" />
								<div className="p-4 space-y-3">
									<div className="h-3 bg-gray-100 rounded-full animate-pulse w-1/3" />
									<div className="h-4 bg-gray-100 rounded-full animate-pulse w-3/4" />
									<div className="h-3 bg-gray-100 rounded-full animate-pulse" />
									<div className="flex justify-between items-center pt-2">
										<div className="h-5 bg-gray-100 rounded-full animate-pulse w-16" />
										<div className="h-8 bg-gray-100 rounded-full animate-pulse w-24" />
									</div>
								</div>
							</div>
						))}
					</div>
				) : productsError ? (
					<div className="text-center py-16">
						<p className="text-gray-500">Failed to load products. Please try again.</p>
					</div>
				) : products.length === 0 ? (
					<div className="text-center py-16">
						<p className="text-gray-500">{offset > 0 ? "No more products." : "No products found in this category."}</p>
					</div>
				) : (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
						{products.map((product) => (
							<ProductCard key={product.id} product={product} />
						))}
					</div>
				)}

				{!productsLoading && !productsError && (products.length > 0 || offset > 0) && (
					<div className="mt-10 flex justify-center gap-3">
						<button
							onClick={() => setOffset(Math.max(0, offset - PAGE_SIZE))}
							disabled={offset === 0}
							className="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-full text-sm font-medium disabled:opacity-40 hover:bg-gray-50 transition-colors"
						>
							Previous
						</button>
						<button
							onClick={() => setOffset(offset + PAGE_SIZE)}
							disabled={products.length < PAGE_SIZE}
							className="px-5 py-2.5 bg-indigo-600 text-white rounded-full text-sm font-medium disabled:opacity-40 hover:bg-indigo-700 transition-colors"
						>
							Next
						</button>
					</div>
				)}
			</div>
		</div>
	);
}
