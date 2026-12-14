
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Heart, ShoppingCart, Star, Watch, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { AddItems } from '../redux/WishSlice'
import { AddtoCart } from '../redux/CartSlice'
import { Link } from 'react-router-dom'

const Watches = ({ Search = "", DarkMode = false }) => {
    const dispatch = useDispatch()

    const Navigate = useNavigate()

    const selector = useSelector(state => state.products.items)

    const filterProducts = selector.filter((item) => (
        ["mens-watches", "womens-watches"].includes(item.category) &&
        (
            item.title.toLowerCase().includes(Search.toLowerCase()) ||
            item.description.toLowerCase().includes(Search.toLowerCase())
        )
    ))

    return (
        <div className={`min-h-screen px-4 py-8 sm:px-6 lg:px-8 ${DarkMode
            ? "bg-slate-950 text-white"
            : "bg-slate-50 text-slate-900"
            }`}>

            <div className="max-w-7xl mx-auto">

                {/* Watches Hero */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-purple-950 to-slate-900 px-6 py-12 sm:px-10 md:py-16 mb-12">

                    <div className="absolute -right-10 -top-16 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl"></div>

                    <div className="relative z-10 max-w-2xl">

                        <div className="flex items-center gap-2 text-purple-300 mb-5">
                            <Watch size={22} />
                            <span className="text-sm font-semibold tracking-widest uppercase">
                                ShopPeak Watch Collection
                            </span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-white">
                            Time to Upgrade
                            <span className="block text-purple-400">
                                Your Style
                            </span>
                        </h1>

                        <p className="text-slate-300 mt-5 text-sm sm:text-base max-w-lg leading-relaxed">
                            Discover stylish watches that bring together
                            elegance, comfort and everyday functionality.
                        </p>

                        <button
                            onClick={() => document.getElementById("watch-products")?.scrollIntoView({ behavior: "smooth" })}
                            className="mt-7 inline-flex items-center gap-3 bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl font-semibold transition"
                        >
                            Explore Collection
                            <ArrowRight size={18} />
                        </button>

                    </div>
                </div>

                {/* Section Heading */}
                <div id="watch-products" className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-7">

                    <div>
                        <h2 className={`text-2xl sm:text-3xl font-bold ${DarkMode ? "text-white" : "text-slate-900"
                            }`}>
                            Premium Watches
                        </h2>

                        <p className={`text-sm mt-2 ${DarkMode ? "text-slate-400" : "text-slate-500"
                            }`}>
                            Find the perfect watch for every occasion.
                        </p>
                    </div>

                    <p className={`text-sm font-medium ${DarkMode ? "text-purple-300" : "text-purple-700"
                        }`}>
                        {filterProducts.length} Products Available
                    </p>

                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                    {
                        filterProducts.map((product) => (

                            <div
                                key={product.id}
                                className={`group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${DarkMode
                                    ? "bg-slate-900 border-slate-700 hover:shadow-purple-950/30"
                                    : "bg-white border-slate-200 hover:shadow-purple-100"
                                    }`}
                            >

                                {/* Product Image */}
                                <div className={`relative p-5 ${DarkMode ? "bg-slate-800" : "bg-slate-100"
                                    }`}>

                                    <Link to={`/product/${product.id}`}>
                                        <img
                                            src={product.thumbnail}
                                            alt={product.title}
                                            className="w-full h-52 object-contain group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </Link>

                                    <span className="absolute top-4 left-4 bg-purple-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                                        {product.category === "mens-watches" ? "Men's Watch" : "Women's Watch"}
                                    </span>

                                    <button onClick={() => dispatch(AddItems(product))}
                                        className="absolute top-4 right-4 bg-white text-slate-700 p-2.5 rounded-full shadow-md hover:text-red-500 transition"
                                        aria-label="Add to wishlist"
                                    >
                                        <Heart size={19} />
                                    </button>

                                </div>

                                {/* Product Details */}
                                <div className="p-5">

                                    <h3 className={`font-semibold text-base line-clamp-1 ${DarkMode ? "text-white" : "text-slate-900"
                                        }`}>
                                        {product.title}
                                    </h3>

                                    <p className={`text-sm mt-2 line-clamp-2 min-h-10 ${DarkMode ? "text-slate-400" : "text-slate-500"
                                        }`}>
                                        {product.description}
                                    </p>

                                    {/* Rating */}
                                    <div className="flex items-center gap-2 mt-4">

                                        <div className="flex items-center gap-1 text-amber-500">
                                            <Star size={16} fill="currentColor" />
                                            <span className={`text-sm font-semibold ${DarkMode ? "text-slate-200" : "text-slate-700"
                                                }`}>
                                                {product.rating}
                                            </span>
                                        </div>

                                    </div>

                                    {/* Price and Button */}
                                    <div className="flex items-center justify-between gap-3 mt-5">

                                        <span className="text-xl font-bold text-purple-500">
                                            ${product.price}
                                        </span>

                                        <button onClick={() => dispatch(AddtoCart(product))}
                                            className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition"
                                        >
                                            <ShoppingCart size={17} />
                                            Add to Cart
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))
                    }

                </div>

                {/* Empty State */}
                {
                    filterProducts.length === 0 && (
                        <div className="text-center py-20">

                            <Watch
                                size={48}
                                className={`mx-auto mb-4 ${DarkMode ? "text-slate-600" : "text-slate-300"
                                    }`}
                            />

                            <h3 className={`text-xl font-bold ${DarkMode ? "text-white" : "text-slate-900"
                                }`}>
                                No Watches Found
                            </h3>

                            <p className={`text-sm mt-2 ${DarkMode ? "text-slate-400" : "text-slate-500"
                                }`}>
                                Try another search or explore our other collections.
                            </p>

                            <button
                                onClick={() => Navigate("/shop")}
                                className="mt-6 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                            >
                                Explore All Products
                            </button>

                        </div>
                    )}

            </div>

        </div>
    )
}

export default Watches
