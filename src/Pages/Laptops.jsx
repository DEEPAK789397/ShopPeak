
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AddtoCart } from '../redux/CartSlice'
import { Link } from 'react-router-dom'

const Laptops = () => {
    const dispatch = useDispatch()
    const selector = useSelector(state => state.products.items)

    const FilterProducts = selector.filter((product) => {
        return product.category === "laptops"
    })

    return (
        <section className="w-full bg-slate-50 min-h-screen py-10">

            <div className="max-w-7xl mx-auto px-5">

                {/* Heading */}
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
                        Laptops
                    </h1>
                    <p className="text-slate-500 mt-2 text-base md:text-lg">
                        Discover powerful laptops for work, gaming and everyday use
                    </p>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                    {FilterProducts.map((product) => (
                        <div
                            key={product.id}
                            className="group bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                        >

                            {/* Product Image */}
                            <div className="h-56 bg-slate-100 flex items-center justify-center p-5 overflow-hidden">
                                <Link to={`/product/${product.id}`}>
                                    <img
                                        src={product.thumbnail}
                                        alt={product.title}
                                        className="w-full h-52 object-contain group-hover:scale-105 transition-transform duration-300"
                                    />
                                </Link>
                            </div>

                            {/* Product Details */}
                            <div className="p-5">

                                <h2 className="text-base font-bold text-slate-800 line-clamp-1 group-hover:text-purple-700 transition-colors">
                                    {product.title}
                                </h2>

                                <p className="text-sm text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                                    {product.description}
                                </p>

                                <p className="text-xl font-bold text-purple-800 mt-4">
                                    ₹{product.price}
                                </p>

                                <p className="text-sm text-yellow-500 mt-2 font-medium">
                                    ⭐ {product.rating}
                                </p>

                                {/* Add to Cart */}
                                <button
                                    onClick={() => dispatch(AddtoCart(product))}
                                    className="w-full mt-5 bg-purple-800 text-white font-semibold py-3 rounded-lg hover:bg-purple-900 active:scale-95 transition-all duration-200"
                                >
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

export default Laptops
