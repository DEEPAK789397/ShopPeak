import { createReducer, createSlice } from "@reduxjs/toolkit"


const initialState = {
    items: JSON.parse(localStorage.getItem("Cart")) || []
}

const CartSlice = createSlice({
    name: "Cart",
    initialState,
    reducers: {
        AddtoCart: (state, action) => {
            const ExistingProduct = state.items.find(item => item.id === action.payload.id)
            if (ExistingProduct) {
                ExistingProduct.quantity += 1
            } else {
                state.items.push({
                    ...action.payload,
                    quantity: 1
                })
            }
            localStorage.setItem("Cart", JSON.stringify(state.items))

        },

        RemoveItem: (state, action) => {
            const Data = state.items.filter((DataItem) => {
                return DataItem.id !== action.payload.id
            })

            state.items = Data

            localStorage.setItem("Cart", JSON.stringify(state.items))
        },
        IncreaseProduct: (state, action) => {
            const Porducts = state.items.find(item => (
                item.id === action.payload.id
            ))
            if (Porducts) {
                Porducts.quantity += 1
            }
            localStorage.setItem("Cart", JSON.stringify(state.items))
        },
        DecrementItems: (state, action) => {
            const Products = state.items.find(item => (
                item.id === action.payload.id
            ))
            if (Products && Products.quantity > 1) {
                Products.quantity -= 1
            }
            localStorage.setItem("Cart", JSON.stringify(state.items))
        }

    }
})
export const { AddtoCart, RemoveItem, DecrementItems, IncreaseProduct } = CartSlice.actions
export default CartSlice.reducer
