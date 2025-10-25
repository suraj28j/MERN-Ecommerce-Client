import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const initialState = {
    isLoading: false,
    reviews: []
}

export const addReview = createAsyncThunk(
    '/review/addReview',
    async (formdata) => {
        const result = await axios.post(`http://localhost:8000/api/shop/review/add`, formdata)
        return result?.data;
    }
)

export const getReview = createAsyncThunk(
    '/review/getReview',
    async (id) => {
        const result = await axios.get(`http://localhost:8000/api/shop/review/${id}`)
        return result?.data;
    }
)

const reviewSlice = createSlice({
    name: "reviewSlice",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getReview.pending, (state) => {
                state.isLoading = true
            })
            .addCase(getReview.fulfilled, (state, action) => {
                state.isLoading = false
                state.reviews = action.payload.data
            })
            .addCase(getReview.rejected, (state) => {
                state.isLoading = false
                state.reviews = []
            })
    }
})

export default reviewSlice.reducer