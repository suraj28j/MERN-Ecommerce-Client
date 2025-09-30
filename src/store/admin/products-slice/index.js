import axios from "axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
    isLoading: false,
    productList: []
}

export const addNewProduct = createAsyncThunk(
    '/product/addnewproduct',
    async (formData) => {
        const result = await axios.post('http://localhost:8000/api/admin/products/add', formData, {
            headers: {
                "Content-Type": 'application/json'
            }
        })
        console.log("addNewProduct : ", result);

        return result?.data;
    }
)

export const fetchAllProducts = createAsyncThunk(
    '/product/fetchallproducts',
    async () => {
        const result = await axios.get('http://localhost:8000/api/admin/products/get')
        return result?.data;
    }
)

export const editProduct = createAsyncThunk(
    '/product/editproduct',
    async ({id, formData}) => {
        const result = await axios.put(`http://localhost:8000/api/admin/products/edit/${id}`, formData, {
            headers: {
                "Content-Type": 'application/json'
            }
        })
        return result?.data;
    }
)

export const deleteProduct = createAsyncThunk(
    '/product/deleteproduct',
    async (id) => {
        const result = await axios.delete(`http://localhost:8000/api/admin/products/delete/${id}`)
        return result.data;
    }
)


const adminProductSlice = createSlice({
    name: 'adminProduct',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAllProducts.pending, (state) => {
                state.isLoading = true
            })
            .addCase(fetchAllProducts.fulfilled, (state, action) => {
                // console.log("payload : ",action.payload.data);
                state.isLoading = false;
                state.productList = action.payload.data;
            })
            .addCase(fetchAllProducts.rejected, (state, action) => {
                state.isLoading = false;
                state.productList = [];
            })
    }
})


export default adminProductSlice.reducer