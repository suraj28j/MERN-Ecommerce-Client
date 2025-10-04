import axios from "axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { data } from "react-router-dom";

const initialState = {
    cartItems: [],
    isLoading: false
}

export const addToCart = createAsyncThunk('cart/addtocart',
    async ({ userId, productId, quantity }) => {
        const response = await axios.post("http://localhost:8000/api/shop/cart/add",
            {
                userId,
                productId,
                quantity
            }
        );
        return response.data;
    }
)

export const fetchCartItems = createAsyncThunk('cart/fetchcartitems',
    async (userId) => {
        const response = await axios.get(`http://localhost:8000/api/shop/cart/get/${userId}`);
        return response.data;
    }
)

export const deletCartItem = createAsyncThunk('cart/deletcartitem',
    async ({ userId, productId }) => {
        
        const response = await axios.delete(`http://localhost:8000/api/shop/cart/${userId}/${productId}`);
        return response.data;
    }
)

export const updateCartQuantity = createAsyncThunk('cart/updatecartquantity',
    async ({ userId, productId, quantity }) => {
        const response = await axios.put("http://localhost:8000/api/shop/cart/update-cart",
            {
                userId,
                productId,
                quantity
            }
        );
        return response.data;
    }
)

const shoppingCartSlice = createSlice({
    name: 'shoppingCart',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(addToCart.pending, (state) => {
                state.isLoading = true
            })
            .addCase(addToCart.fulfilled, (state, action) => {
                state.isLoading = false;
                state.cartItems = action.payload.data

            })
            .addCase(addToCart.rejected, (state) => {
                state.isLoading = false;
                state.cartItems = [];
            })

            .addCase(fetchCartItems.pending, (state) => {
                state.isLoading = true
            })
            .addCase(fetchCartItems.fulfilled, (state, action) => {
                state.isLoading = false;
                state.cartItems = action.payload.data

            })
            .addCase(fetchCartItems.rejected, (state) => {
                state.isLoading = false;
                state.cartItems = [];
            })

            .addCase(updateCartQuantity.pending, (state) => {
                state.isLoading = true
            })
            .addCase(updateCartQuantity.fulfilled, (state, action) => {
                state.isLoading = false;
                state.cartItems = action.payload.data

            })
            .addCase(updateCartQuantity.rejected, (state) => {
                state.isLoading = false;
                state.cartItems = [];
            })

            .addCase(deletCartItem.pending, (state) => {
                state.isLoading = true
            })
            .addCase(deletCartItem.fulfilled, (state, action) => {
                state.isLoading = false;
                state.cartItems = action.payload.data

            })
            .addCase(deletCartItem.rejected, (state) => {
                state.isLoading = false;
                state.cartItems = [];
            })
    }
})

export default shoppingCartSlice.reducer;