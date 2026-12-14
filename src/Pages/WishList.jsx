
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Heart, ShoppingCart, Trash2, Star, PackageOpen } from 'lucide-react'
import { Link } from 'react-router-dom'

import { AddtoCart, RemoveItem } from '../redux/CartSlice'
import { RemoveItems } from '../redux/WishSlice'

const WishList = () => {
  const dispatch = useDispatch()
  const selector = useSelector(state => state.WishList.items)

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-red-50 p-3">
              <Heart size={28} className="text-red-500" fill="currentColor" />
            </div>

            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                My Wishlist
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Your favourite products, all in one place.
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm font-medium text-slate-500">
            {selector.length} Saved Products
          </p>
        </div>

        {/* Wishlist Products */}
        {selector.length > 0 ? (

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {selector.map((product) => (

              <div
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* Product Image */}
                <div className="relative flex h-56 items-center justify-center overflow-hidden bg-slate-100 p-6">

                  <Link to={`/product/${product.id}`}>
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="w-full h-52 object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>

                  <span className="absolute left-3 top-3 rounded-full bg-purple-700 px-3 py-1 text-xs font-semibold capitalize text-white">
                    {product.category}
                  </span>

                  <button
                    onClick={() => dispatch(RemoveItems(product))}
                    className="absolute right-3 top-3 rounded-full bg-white p-2.5 text-red-500 shadow-md transition hover:bg-red-50 active:scale-95"
                    title="Remove from Wishlist"
                  >
                    <Heart size={20} fill="currentColor" />
                  </button>

                </div>

                {/* Product Details */}
                <div className="flex flex-1 flex-col p-5">

                  <h2 className="line-clamp-1 text-base font-bold text-slate-800">
                    {product.title}
                  </h2>

                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-relaxed text-slate-500">
                    {product.description}
                  </p>

                  {/* Price and Rating */}
                  <div className="mt-4 flex items-center justify-between">

                    <p className="text-xl font-extrabold text-purple-700">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>

                    <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
                      <Star size={16} fill="currentColor" />
                      {product.rating}
                    </div>

                  </div>

                  {/* Action Buttons */}
                  <div className="mt-5 flex gap-3">

                    <button
                      onClick={() => dispatch(AddtoCart(product))}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-purple-700 py-3 text-sm font-semibold text-white transition hover:bg-purple-800 active:scale-95"
                    >
                      <ShoppingCart size={17} />
                      Add to Cart
                    </button>

                    <button
                      onClick={() => dispatch(RemoveItems(product))}
                      className="rounded-xl border border-red-200 bg-red-50 px-4 text-red-500 transition hover:bg-red-100 active:scale-95"
                      title="Remove Product"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        ) : (

          /* Empty Wishlist */
          <div className="flex min-h-96 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 text-center">

            <div className="rounded-full bg-red-50 p-5">
              <PackageOpen size={55} className="text-red-300" />
            </div>

            <h2 className="mt-5 text-2xl font-bold text-slate-800">
              Your Wishlist is Empty
            </h2>

            <p className="mt-2 max-w-md text-sm text-slate-500">
              You haven't saved any products yet. Explore our collection and add your favourite products here.
            </p>

          </div>

        )}

      </div>
    </div>
  )
}

export default WishList
