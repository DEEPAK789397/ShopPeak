import { configureStore } from '@reduxjs/toolkit'
import productReducer from "./ProductSlice";
import CartSlice from "./CartSlice"
import WishSlice from './WishSlice'
import OrderSllice from "./OrderSlice"

const store = configureStore({
    reducer: {
        products: productReducer,
        cart: CartSlice,
        WishList: WishSlice,
        Order: OrderSllice
    }
})

export default store