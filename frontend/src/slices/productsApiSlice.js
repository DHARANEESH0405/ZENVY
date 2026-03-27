import { apiSlice } from './apiSlice';
import { PRODUCTS_URL } from '../constants';

export const productsApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: ({ keyword, pageNumber, category, minPrice, maxPrice, rating, sortOrder }) => ({
                url: PRODUCTS_URL,
                params: {
                    keyword,
                    pageNumber,
                    category,
                    minPrice,
                    maxPrice,
                    rating,
                    sortOrder
                },
            }),
            keepUnusedDataFor: 5,
            providesTags: ['Product'],
        }),
        getProductDetails: builder.query({
            query: (productId) => ({
                url: `${PRODUCTS_URL}/${productId}`,
            }),
            keepUnusedDataFor: 5,
        }),
        createReview: builder.mutation({
            query: (data) => ({
                url: `${PRODUCTS_URL}/${data.productId}/reviews`,
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Product'],
        }),
        getProductsCategories: builder.query({
            query: () => ({
                url: `${PRODUCTS_URL}/categories`,
            }),
            keepUnusedDataFor: 5,
        }),
    }),
});

export const {
    useGetProductsQuery,
    useGetProductDetailsQuery,
    useCreateReviewMutation,
    useGetProductsCategoriesQuery,
} = productsApiSlice;
