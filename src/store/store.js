import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth-slice/index"
import adminProductSlice from "./admin/products-slice/index"
import shopProductSlice from "./shop/products-slice/index"
import shopCartSlice from "./shop/cart-slice/index"

const store = configureStore({
    reducer: {
        auth: authReducer,
        adminProducts: adminProductSlice,
        shopProducts: shopProductSlice,
        shopCart: shopCartSlice
    }
})

export default store