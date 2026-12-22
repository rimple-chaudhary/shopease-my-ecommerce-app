import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Category {
	id: number;
	name: string;
	image: string;
}

export interface Product {
	id: number;
	title: string;
	price: number;
	description: string;
	category: Category;
	images: string[];
}

interface ProductQuery {
	limit: number;
	offset: number;
	categoryId?: number;
}

export const productApi = createApi({
	reducerPath: "productApi",
	baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
	endpoints: (builder) => ({
		getProducts: builder.query<Product[], ProductQuery>({
			query: (params) => ({ url: "/products", params }),
		}),
		getProductById: builder.query<Product, number>({
			query: (id) => `/products/${id}`,
		}),
		getProductsByIds: builder.query<Product[], number[]>({
			// A product that has since been deleted upstream is skipped rather than failing the whole list.
			queryFn: async (ids, _api, _options, fetchWithBQ) => {
				const results = await Promise.all(ids.map((id) => fetchWithBQ(`/products/${id}`)));
				const failure = results.find(({ error }) => error && error.status !== 404)?.error;
				if (failure) return { error: failure };
				return { data: results.flatMap(({ data }) => (data ? [data as Product] : [])) };
			},
		}),
		getCategories: builder.query<Category[], void>({
			query: () => "/categories",
		}),
	}),
});

export const { useGetProductsQuery, useGetProductByIdQuery, useGetProductsByIdsQuery, useGetCategoriesQuery } = productApi;
