"use client";

import { useState } from "react";
import { Category } from "@/services/productApi";

const VISIBLE_COUNT = 5;

interface CategoryFilterProps {
	categories: Category[];
	selectedCategoryId: number | null;
	onCategoryChange: (categoryId: number | null) => void;
	isLoading?: boolean;
}

export const CategoryFilter = ({ categories, selectedCategoryId, onCategoryChange, isLoading = false }: CategoryFilterProps) => {
	const [expanded, setExpanded] = useState(false);

	const hasMore = categories.length > VISIBLE_COUNT;
	const visibleCategories = expanded ? categories : categories.slice(0, VISIBLE_COUNT);

	return (
		<div className="flex flex-wrap gap-2 mb-8 items-center">
			<button
				onClick={() => onCategoryChange(null)}
				disabled={isLoading}
				className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
					selectedCategoryId === null
						? "bg-indigo-600 text-white shadow-sm"
						: "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
				} disabled:opacity-50`}
			>
				All
			</button>
			{visibleCategories.map((category) => (
				<button
					key={category.id}
					onClick={() => onCategoryChange(category.id)}
					disabled={isLoading}
					className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
						selectedCategoryId === category.id
							? "bg-indigo-600 text-white shadow-sm"
							: "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
					} disabled:opacity-50`}
				>
					{category.name}
				</button>
			))}
			{hasMore && (
				<button
					onClick={() => setExpanded(!expanded)}
					className="px-4 py-2 rounded-full text-sm font-medium text-indigo-600 hover:bg-indigo-50 border border-indigo-200 transition-all"
				>
					{expanded ? "Show less" : `+${categories.length - VISIBLE_COUNT} more`}
				</button>
			)}
		</div>
	);
};
