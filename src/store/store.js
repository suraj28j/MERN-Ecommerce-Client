import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./auth-slice/index"
import adminProductSlice from "./admin/products-slice/index"
import adminOrderSlice from "./admin/order-slice/index"

import shopProductSlice from "./shop/products-slice/index"
import shopCartSlice from "./shop/cart-slice/index"
import shopAddressSlice from "./shop/address-slice/index"
import shopOrderSlice from "./shop/order-slice/index"
import shopSearchSlice from "./shop/search-slice/index"
import shopReviewSlice from "./shop/review-slice/index"
import commonFeatureSlice from "./common-slice/index"


const store = configureStore({
    reducer: {
        auth: authReducer,
        adminOrder: adminOrderSlice,
        adminProducts: adminProductSlice,

        shopProducts: shopProductSlice,
        shopCart: shopCartSlice,
        shopAddress: shopAddressSlice,
        shopOrder: shopOrderSlice,
        shopSearch: shopSearchSlice,
        shopReview: shopReviewSlice,
        commonFeature: commonFeatureSlice
    }
})

export default store