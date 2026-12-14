
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AddtoCart } from '../redux/CartSlice'
import { Heart, ShoppingCart, Star, Zap } from 'lucide-react'
import { AddItems } from '../redux/WishSlice'
import { Link } from 'react-router-dom'

const Electronics = ({ Search }) => {
    const dispatch = useDispatch()
    const selector = useSelector(state => state.products.items)

    const FilterProducts = selector.filter(item =>
        ["smartphones", "laptops", "mobile-accessories"].includes(item.category) &&
        ((item.title || "").toLowerCase().includes((Search || "").toLowerCase()) ||
            (item.brand || "").toLowerCase().includes((Search || "").toLowerCase()) ||
            (item.category || "").toLowerCase().includes((Search || "").toLowerCase()))
    )

    return (
        <section className="min-h-screen w-full bg-slate-50 py-10 sm:py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Page Header */}
                <div className="mb-10 overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-purple-950 to-slate-900 px-6 py-10 sm:px-10 sm:py-14">
                    <div className="max-w-2xl">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-400/10 px-4 py-2 text-sm font-semibold text-purple-200">
                            <Zap size={16} />
                            ShopPeak Collection
                        </div>

                        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
                            Explore Electronics
                        </h1>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                            Discover the latest smartphones, laptops and accessories.
                            Upgrade your everyday experience with amazing products.
                        </p>

                        <div className="mt-6 inline-flex rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-white">
                            {FilterProducts.length} Products Available
                        </div>
                    </div>
                </div>

                {/* Products Heading */}
                <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                            Electronics Collection
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Find the right technology for your needs.
                        </p>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                    {FilterProducts.map((item) => (
                        <div
                            key={item.id}
                            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl"
                        >
                            {/* Product Image */}
                            <div className="relative flex h-56 items-center justify-center overflow-hidden bg-slate-100 p-6">

                                <span className="absolute left-3 top-3 z-10 rounded-full bg-purple-700 px-3 py-1.5 text-xs font-semibold capitalize text-white shadow-sm">
                                    {item.category.replaceAll('-', ' ')}
                                </span>

                                <Link to={`/product/${item.id}`}>
                                    <img
                                        src={item.thumbnail}
                                        alt={item.title}
                                        className="w-full h-52 object-contain group-hover:scale-105 transition-transform duration-300"
                                    />
                                </Link>

                                <button onClick={() => dispatch(AddItems(item))}
                                    className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-500 shadow-md transition-all duration-300 hover:scale-110 hover:bg-red-50 hover:text-red-500 active:scale-95"
                                >
                                    <Heart size={20} />
                                </button>
                            </div>

                            {/* Product Details */}
                            <div className="flex flex-1 flex-col p-5">

                                <h2 className="line-clamp-1 text-base font-bold text-slate-800 transition-colors group-hover:text-purple-700">
                                    {item.title}
                                </h2>

                                <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-relaxed text-slate-500">
                                    {item.description}
                                </p>

                                <div className="mt-4 flex items-center justify-between">
                                    <p className="text-xl font-extrabold text-purple-700">
                                        ₹{item.price.toLocaleString('en-IN')}
                                    </p>

                                    <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
                                        <Star size={16} fill="currentColor" />
                                        {item.rating}
                                    </div>
                                </div>

                                {/* Add to Cart */}
                                <button
                                    onClick={() => dispatch(AddtoCart(item))}
                                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-purple-200 transition-all duration-300 hover:bg-purple-800 hover:shadow-lg active:scale-95"
                                >
                                    <ShoppingCart size={18} />
                                    Add to Cart
                                </button>

                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    )
}

export default Electronics
