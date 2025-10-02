import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    isLoading: false,
    productList: []
}

export const fetchAllFilteredProducts = createAsyncThunk(
    '/product/fetchallproducts',
    async ({ filterParams, sortParams }) => {

        const query = new URLSearchParams({ ...filterParams, sortBy: sortParams })
        const result = await axios.get(`http://localhost:8000/api/shop/products/get?${query}`)
        return result?.data;
    }
)

const shopProductSlice = createSlice({
    name: 'shoppingProducts',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAllFilteredProducts.pending, (state, action) => {
                state.isLoading = true
            })
            .addCase(fetchAllFilteredProducts.fulfilled, (state, action) => {
                // console.log(action.payload);
                state.isLoading = false;
                state.productList = action.payload.data;
            })
            .addCase(fetchAllFilteredProducts.rejected, (state, action) => {
                state.isLoading = false
                state.productList = [];
            })

    }
})

export default shopProductSlice.reducer