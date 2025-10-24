import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    isloading: false,
    searchResult: []
}

export const getSearchResult = createAsyncThunk(
    '/search/getSearchResult',
    async (keyword) => {
        const result = await axios.get(`http://localhost:8000/api/shop/search/${keyword}`)
        return result?.data;
    }
)

const searchSlice = createSlice({
    name: 'searchSlice',
    initialState,
    reducers: {
        resetSearchResult: (state) => {
            state.searchResult = []
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getSearchResult.pending, (state) => {
                state.isloading = true;
            })
            .addCase(getSearchResult.fulfilled, (state, action) => {
                state.isloading = false;
                state.searchResult = action.payload.data
            })
            .addCase(getSearchResult.rejected, (state) => {
                state.isloading = false;
                state.searchResult = [];
            })
    }
})
export const { resetSearchResult } = searchSlice.actions
export default searchSlice.reducer