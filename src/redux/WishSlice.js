import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    items: JSON.parse(localStorage.getItem("WishList")) || []

}

const WishProducts = createSlice({
    name: "WishList",
    initialState,
    reducers: {
        AddItems: (state, action) => {
            const ExistingProduct = state.items.find(item => (
                item.id === action.payload.id
            ))
            if (!ExistingProduct) {
                state.items.push(action.payload)
            }
            localStorage.setItem("WishList", JSON.stringify(state.items))
        },
        RemoveItems: (state, action) => {
            state.items = state.items.filter((item) => (
                item.id !== action.payload.id
            ))
            localStorage.setItem("WishList", JSON.stringify(state.items))
        }



    }

})
export const { AddItems, RemoveItems } = WishProducts.actions
export default WishProducts.reducer