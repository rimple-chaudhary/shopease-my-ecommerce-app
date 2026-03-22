"use client";

import { Category } from "@/services/productApi";

interface CategoryFilterProps {
	categories: Category[];
	selectedCategoryId: number | null;
	onCategoryChange: (categoryId: number | null) => void;
	isLoading?: boolean;
}

export const CategoryFilter = ({ categories, selectedCategoryId, onCategoryChange, isLoading = false }: CategoryFilterProps) => {
	return (
		<div className="flex flex-wrap gap-2 mb-8">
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
			{categories.map((category) => (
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
		</div>
	);
};
