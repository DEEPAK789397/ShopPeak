
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { CancelOrder, CheckDelivery } from '../redux/OrderSlice'
import {
    Package,
    Clock3,
    CheckCircle2,
    XCircle,
    ShoppingBag,
    CalendarDays,
    ArrowRight,
    Truck,
    Hash
} from 'lucide-react'

const Myorders = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [Filter, SetFilter] = useState("All")

    const Orders = useSelector((state) => state.Order.items)

    // Order Statistics
    const Processing = Orders.filter(
        (order) => order.status === "Processing"
    ).length

    const Delivered = Orders.filter(
        (order) => order.status === "Delivered"
    ).length

    const Cancelled = Orders.filter(
        (order) => order.status === "Cancelled"
    ).length

    // Filter Orders
    const FilterProducts = Orders.filter((order) => (
        Filter === "All" || order.status === Filter
    ))

    // Latest Orders First
    const SortedOrders = [...FilterProducts].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
    )

    // Status Styling
    const StatusStyle = {
        Processing: "bg-blue-50 text-blue-700 border-blue-200",
        Delivered: "bg-green-50 text-green-700 border-green-200",
        Cancelled: "bg-red-50 text-red-700 border-red-200"
    }

    // Summary Cards
    const SummaryCards = [
        {
            title: "Total Orders",
            count: Orders.length,
            icon: Package,
            color: "bg-purple-100 text-purple-700",
            border: "border-purple-200"
        },
        {
            title: "Processing",
            count: Processing,
            icon: Clock3,
            color: "bg-blue-100 text-blue-700",
            border: "border-blue-200"
        },
        {
            title: "Delivered",
            count: Delivered,
            icon: CheckCircle2,
            color: "bg-green-100 text-green-700",
            border: "border-green-200"
        },
        {
            title: "Cancelled",
            count: Cancelled,
            icon: XCircle,
            color: "bg-red-100 text-red-700",
            border: "border-red-200"
        }
    ]

    const Filters = ["All", "Processing", "Delivered", "Cancelled"]

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-7xl">

                {/* Page Header */}
                <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <div className="mb-2 flex items-center gap-2 text-purple-700">
                            <ShoppingBag size={20} />
                            <span className="text-sm font-semibold uppercase tracking-widest">
                                ShopPeak Orders
                            </span>
                        </div>

                        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                            My Orders
                        </h1>

                        <p className="mt-2 text-sm text-slate-500 sm:text-base">
                            Track, manage and view all your orders in one place.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/shop")}
                        className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-purple-200 transition hover:bg-purple-800"
                    >
                        <ShoppingBag size={18} />
                        Continue Shopping
                        <ArrowRight size={17} />
                    </button>

                </div>

                {/* Statistics Cards */}
                <div className="mb-9 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">

                    {SummaryCards.map((card) => {

                        const Icon = card.icon

                        return (
                            <div
                                key={card.title}
                                className={`rounded-2xl border ${card.border} bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6`}
                            >
                                <div className="flex items-start justify-between gap-2">

                                    <div>
                                        <p className="text-xs font-medium text-slate-500 sm:text-sm">
                                            {card.title}
                                        </p>

                                        <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                                            {card.count}
                                        </h2>
                                    </div>

                                    <div className={`rounded-xl p-2.5 sm:p-3 ${card.color}`}>
                                        <Icon size={22} />
                                    </div>

                                </div>
                            </div>
                        )
                    })}

                </div>

                {/* Filter Section */}
                <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">

                    <div>
                        <h2 className="text-lg font-bold text-slate-900">
                            Order History
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Showing {SortedOrders.length} orders
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">

                        {Filters.map((item) => (
                            <button
                                key={item}
                                onClick={() => SetFilter(item)}
                                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${Filter === item
                                        ? "bg-purple-700 text-white shadow-sm"
                                        : "bg-slate-100 text-slate-600 hover:bg-purple-50 hover:text-purple-700"
                                    }`}
                            >
                                {item === "All" ? "All Orders" : item}
                            </button>
                        ))}

                    </div>

                </div>

                {/* Empty Orders */}
                {SortedOrders.length === 0 ? (

                    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-20 text-center shadow-sm">

                        <div className="mb-5 rounded-full bg-purple-100 p-6 text-purple-700">
                            <Package size={45} strokeWidth={1.5} />
                        </div>

                        <h2 className="text-2xl font-bold text-slate-900">
                            {Filter === "All"
                                ? "No Orders Yet"
                                : `No ${Filter} Orders`}
                        </h2>

                        <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
                            {Filter === "All"
                                ? "You haven't placed any orders yet. Explore our collection and find something amazing."
                                : `You don't have any orders with ${Filter.toLowerCase()} status.`}
                        </p>

                        <button
                            onClick={() => {
                                if (Filter === "All") {
                                    navigate("/shop")
                                } else {
                                    SetFilter("All")
                                }
                            }}
                            className="mt-6 flex items-center gap-2 rounded-xl bg-purple-700 px-6 py-3 font-semibold text-white transition hover:bg-purple-800"
                        >
                            {Filter === "All" ? "Start Shopping" : "View All Orders"}
                            <ArrowRight size={18} />
                        </button>

                    </div>

                ) : (

                    <div className="space-y-5">

                        {SortedOrders.map((order) => (

                            <div
                                key={order.id}
                                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
                            >

                                {/* Order Header */}
                                <div className="flex flex-col gap-4 border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">

                                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">

                                        <div>
                                            <p className="mb-1 flex items-center gap-1 text-xs font-medium text-slate-500">
                                                <Hash size={13} />
                                                Order ID
                                            </p>

                                            <p className="max-w-52 truncate font-mono text-xs font-semibold text-slate-800 sm:max-w-64">
                                                {order.id}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="mb-1 flex items-center gap-1 text-xs font-medium text-slate-500">
                                                <CalendarDays size={13} />
                                                Order Date
                                            </p>

                                            <p className="text-sm font-semibold text-slate-800">
                                                {new Date(order.date).toLocaleDateString("en-IN", {
                                                    day: "numeric",
                                                    month: "short",
                                                    year: "numeric"
                                                })}
                                            </p>
                                        </div>

                                    </div>

                                    {/* Order Status */}
                                    <span
                                        className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold ${StatusStyle[order.status] || "bg-gray-100 text-gray-700"
                                            }`}
                                    >
                                        {order.status === "Processing" && <Clock3 size={15} />}
                                        {order.status === "Delivered" && <CheckCircle2 size={15} />}
                                        {order.status === "Cancelled" && <XCircle size={15} />}

                                        {order.status}
                                    </span>

                                </div>

                                {/* Products */}
                                <div className="space-y-5 px-5 py-6 sm:px-6">

                                    {order.items.map((product, index) => (

                                        <div
                                            key={`${product.id}-${index}`}
                                            className="flex flex-col gap-5 sm:flex-row sm:items-center"
                                        >

                                            {/* Product Image */}
                                            <div className="flex h-36 w-full shrink-0 items-center justify-center rounded-xl bg-slate-50 p-3 sm:h-32 sm:w-32">
                                                <img
                                                    src={product.thumbnail}
                                                    alt={product.title}
                                                    className="h-full w-full object-contain transition duration-300 hover:scale-105"
                                                />
                                            </div>

                                            {/* Product Details */}
                                            <div className="min-w-0 flex-1">

                                                <h3 className="text-lg font-bold text-slate-900">
                                                    {product.title}
                                                </h3>

                                                <p className="mt-1 text-sm capitalize text-slate-500">
                                                    {product.category?.replaceAll("-", " ")}
                                                </p>

                                                <div className="mt-4 flex flex-wrap gap-x-7 gap-y-2 text-sm">

                                                    <p className="text-slate-600">
                                                        Quantity:
                                                        <span className="ml-2 font-semibold text-slate-900">
                                                            {product.quantity}
                                                        </span>
                                                    </p>

                                                    <p className="text-slate-600">
                                                        Unit Price:
                                                        <span className="ml-2 font-semibold text-slate-900">
                                                            ${product.price.toFixed(2)}
                                                        </span>
                                                    </p>

                                                </div>

                                            </div>

                                            {/* Item Total */}
                                            <div className="sm:text-right">
                                                <p className="text-xs font-medium text-slate-500">
                                                    Item Total
                                                </p>

                                                <p className="mt-1 text-xl font-extrabold text-purple-700">
                                                    ${(product.price * product.quantity).toFixed(2)}
                                                </p>
                                            </div>

                                        </div>

                                    ))}

                                </div>

                                {/* Order Footer */}
                                <div className="flex flex-col gap-5 border-t border-slate-100 bg-slate-50/50 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">

                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                                            Order Total
                                        </p>

                                        <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                                            ${Number(order.total).toFixed(2)}
                                        </h3>

                                        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                                            <Truck size={15} />
                                            {order.status === "Delivered"
                                                ? "Order marked as delivered"
                                                : order.status === "Cancelled"
                                                    ? "This order was cancelled"
                                                    : "Your order is being processed"}
                                        </p>
                                    </div>

                                    {/* Order Actions */}
                                    {order.status === "Processing" && (

                                        <div className="flex flex-col gap-3 sm:flex-row">

                                            <button
                                                onClick={() => dispatch(CancelOrder({ id: order.id }))}
                                                className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                                            >
                                                <XCircle size={18} />
                                                Cancel Order
                                            </button>

                                            <button
                                                onClick={() => dispatch(CheckDelivery({ id: order.id }))}
                                                className="flex items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-800"
                                            >
                                                <CheckCircle2 size={18} />
                                                Mark as Delivered
                                            </button>

                                        </div>

                                    )}

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    )
}

export default Myorders
