import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Heart, Star } from "lucide-react"
import { AddItems } from '../redux/WishSlice'
import { AddtoCart } from '../redux/CartSlice'
import { Link } from 'react-router-dom'

const Fashion = ({ Search }) => {
    const dispatch = useDispatch()
    const selector = useSelector(state => state.products.items)

    const FilterProducts = selector.filter((item) => (
        ["mens-shirts", "womens-dresses"].includes(item.category) &&
        (
            (item.title || "").toLowerCase().includes((Search || "").toLowerCase()) ||
            (item.brand || "").toLowerCase().includes((Search || "").toLowerCase()) ||
            (item.category || "").toLowerCase().includes((Search || "").toLowerCase())
        )
    ))

    return (
        <div className='min-h-screen w-full bg-slate-50 px-4 py-10 sm:px-6 lg:px-8'>
            <div className='max-w-7xl w-full mx-auto'>
                {/* Fashion Heading */}
                <div className="mb-8 flex flex-col gap-3 sm:mb-10">
                    <span className="w-fit rounded-full bg-purple-100 px-4 py-1.5 text-sm font-semibold text-purple-700">
                        Fashion Collection
                    </span>

                    <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">
                        Explore Fashion
                    </h1>

                    <p className="max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
                        Discover the latest styles for men and women. Find your perfect look
                        with our exclusive fashion collection.
                    </p>

                    <p className="text-sm font-medium text-slate-600">
                        Showing <span className="font-bold text-purple-700">{FilterProducts.length}</span> products
                    </p>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 lg:grid-cols-4'>
                    {
                        FilterProducts.map((product) => (
                            <div
                                key={product.id}
                                className='group bg-white rounded-2xl border border-slate-200 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-2 overflow-hidden flex flex-col'
                            >
                                {/* Product Image */}
                                <div className="relative flex h-44 w-full items-center justify-between overflow-hidden bg-slate-100 p-2 sm:h-52 lg:h-56">
                                    <Link to={`/product/${product.id}`}>
                                        <img
                                            src={product.thumbnail}
                                            alt={product.title}
                                            className="w-full h-52 object-contain group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </Link>

                                    <button onClick={() => dispatch(AddItems(product))}
                                        className='absolute right-3 top-3 transition-all duration-300 rounded-full text-slate-500 shadow-md hover:bg-red-50 bg-white p-2 hover:text-red-500'>
                                        <Heart size={20} />
                                    </button>
                                </div>

                                {/* Product Details */}
                                <div className='flex flex-1 flex-col gap-3 p-4 sm:p-5'>

                                    <h1 className='text-base font-semibold text-slate-800 line-clamp-2 sm:text-lg'>
                                        {product.title}
                                    </h1>

                                    <p className='text-sm text-slate-500 line-clamp-2 leading-relaxed'>
                                        {product.description}
                                    </p>

                                    {/* Price and Rating */}
                                    <div className='mt-auto flex items-center justify-between gap-2 pt-2'>
                                        <h1 className='text-xl font-bold text-purple-700'>
                                            ${product.price}
                                        </h1>

                                        <div className='flex items-center gap-1 text-amber-500'>
                                            <Star size={18} fill='currentColor' />
                                            <span className='text-sm font-semibold text-slate-700'>
                                                {product.rating}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Add to Cart Button */}
                                    <button onClick={() => dispatch(AddtoCart(product))}
                                        className='w-full rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-purple-700 active:scale-95 sm:text-base'>
                                        Add to Cart
                                    </button>

                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default Fashion