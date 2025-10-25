import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const initialState = {
    isLoading: false,
    featureImgaeList: []
}

export const getFeatureImage = createAsyncThunk(
    '/feature/getFeatureImage',
    async () => {
        const response = await axios.get(`http://localhost:8000/api/common/feature/get`)
        return response.data;
    }
)

export const addFeatureImage = createAsyncThunk(
    '/feature/addFeatureImage',
    async (image) => {
        const response = await axios.post(`http://localhost:8000/api/common/feature/add`,{image})
        return response.data;
    }
)

const commonSlice = createSlice({
    name: 'commonSlice',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getFeatureImage.pending, (state) => {
                state.isLoading = true
            })
            .addCase(getFeatureImage.fulfilled, (state, action) => {
                state.isLoading = false;
                state.featureImgaeList = action.payload.data
            })
            .addCase(getFeatureImage.rejected, (state) => {
                state.isLoading = false;
                state.featureImgaeList = [];
            })
    }
})

export default commonSlice.reducer;