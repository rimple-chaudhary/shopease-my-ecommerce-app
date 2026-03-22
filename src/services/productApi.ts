import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Product {
	id: number;
	title: string;
	price: number;
	description: string;
	category: Category;
	images: string[];
	creationAt?: string;
	updatedAt?: string;
}

export interface Category {
	id: number;
	name: string;
	image: string;
	creationAt?: string;
	updatedAt?: string;
}

const baseURL = "/api";

export const productApi = createApi({
	reducerPath: "productApi",
	baseQuery: fetchBaseQuery({
		baseUrl: baseURL,
		credentials: "include",
	}),
	tagTypes: ["Product", "Category"],
	endpoints: (builder) => ({
		getProducts: builder.query<Product[], { limit?: number; offset?: number }>({
			query: ({ limit = 10, offset = 0 } = {}) => `/products?limit=${limit}&offset=${offset}`,
			transformResponse: (response: any) => response?.data?.products ?? response,
			providesTags: ["Product"],
		}),
		getProductById: builder.query<Product, number>({
			query: (id) => `/products/${id}`,
			providesTags: ["Product"],
		}),
		searchProducts: builder.query<Product[], string>({
			query: (title) => `/products/?title=${title}`,
		}),
		getCategories: builder.query<Category[], void>({
			query: () => "/categories",
			transformResponse: (response: any) => response?.data?.categories ?? response,
			providesTags: ["Category"],
		}),
		getCategoryById: builder.query<Category, number>({
			query: (id) => `/categories/${id}`,
			transformResponse: (response: any) => response?.data?.category ?? response,
			providesTags: ["Category"],
		}),
		getProductsByCategory: builder.query<Product[], number>({
			queryFn: async (categoryId, _queryApi, _extraOptions, fetchWithBQ) => {
				const categoryResponse = await fetchWithBQ(`/categories/${categoryId}`);
				if (categoryResponse.error) {
					const productsFallback = await fetchWithBQ(`/products?categoryId=${categoryId}`);
					if (productsFallback.error) return { error: productsFallback.error };
					const fbData = productsFallback.data as any;
					return { data: fbData?.data?.products ?? fbData ?? [] };
				}

				const catData = categoryResponse.data as any;
				const category = catData?.data?.category ?? catData;
				if (category?.products) {
					return { data: category.products };
				}

				const productsResponse = await fetchWithBQ(`/products?categoryId=${categoryId}`);
				if (productsResponse.error) return { error: productsResponse.error };
				const prData = productsResponse.data as any;
				return { data: prData?.data?.products ?? prData ?? [] };
			},
			providesTags: ["Product"],
		}),
		getProductsByCategorySlug: builder.query<Product[], string>({
			queryFn: async (slug, _queryApi, _extraOptions, fetchWithBQ) => {
				const categoryRes = await fetchWithBQ(`/categories/slug/${slug}`);
				if (categoryRes.error) return { error: categoryRes.error };

				const catData = categoryRes.data as any;
				const category = catData?.data?.category ?? catData;
				if (category?.products) {
					return { data: category.products };
				}

				const productsRes = await fetchWithBQ(`/categories/${category?.id}/products`);
				if (productsRes.error) return { error: productsRes.error };

				const prData = productsRes.data as any;
				return { data: prData?.data?.products ?? prData ?? [] };
			},
			providesTags: ["Product"],
		}),
	}),
});

export const { useGetProductsQuery, useGetProductByIdQuery, useSearchProductsQuery, useGetCategoriesQuery, useGetCategoryByIdQuery, useGetProductsByCategoryQuery, useGetProductsByCategorySlugQuery } = productApi;
