import { createSlice, current } from "@reduxjs/toolkit"

const initialState = {
    items: JSON.parse(localStorage.getItem("OrderSlice")) || [],
    status: "idle",
    error: null
}

const OrderSlice = createSlice({
    name: "orders",
    initialState,

    reducers: {

        AddOrder: (state, action) => {

            state.items.push(action.payload)

            localStorage.setItem(
                "OrderSlice",
                JSON.stringify(current(state.items))
            )
        },

        CancelOrder: (state, action) => {

            const ExistingOrder = state.items.find(
                (order) => order.id === action.payload.id
            )

            if (ExistingOrder && ExistingOrder.status === "Processing") {

                ExistingOrder.status = "Cancelled"

                localStorage.setItem(
                    "OrderSlice",
                    JSON.stringify(current(state.items))
                )
            }
        },

        CheckDelivery: (state, action) => {

            const ExistingOrder = state.items.find(
                (order) => order.id === action.payload.id
            )

            if (ExistingOrder && ExistingOrder.status === "Processing") {

                ExistingOrder.status = "Delivered"

                localStorage.setItem(
                    "OrderSlice",
                    JSON.stringify(current(state.items))
                )
            }
        }
    }
})

export const {
    AddOrder,
    CancelOrder,
    CheckDelivery
} = OrderSlice.actions

export default OrderSlice.reducer