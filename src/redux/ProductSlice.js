
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Fetch Products
export const FetchProducts = createAsyncThunk(
    'products/FetchProducts',
    async () => {
        const response = await fetch('https://dummyjson.com/products?limit=0')

        if (!response.ok) {
            throw new Error('Failed to fetch products')
        }

        const data = await response.json()

        return data.products
    }
)

const initialState = {
    items: [],
    status: "idle",
    error: null
}

const ProductSlice = createSlice({
    name: "products",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(FetchProducts.pending, (state) => {
                state.status = "loading"
            })
            .addCase(FetchProducts.fulfilled, (state, action) => {
                state.status = "succeeded"
                state.items = action.payload
            })
            .addCase(FetchProducts.rejected, (state, action) => {
                state.status = "failed"
                state.error = action.error.message
            })
    }
})

export default ProductSlice.reducer
