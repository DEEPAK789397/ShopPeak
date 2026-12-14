
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AddtoCart } from '../redux/CartSlice'
import { ShoppingCart, Star, PackageSearch, Heart } from 'lucide-react'
import { AddItems } from '../redux/WishSlice'
import { Link } from 'react-router-dom'
 

const Shop = ({ Search, DarkMode }) => {
  const dispatch = useDispatch()

  const selector = useSelector(state => state.products.items)
  const status = useSelector(state => state.products.status)
  const error = useSelector(state => state.products.error)

  const FilterProducts = selector.filter((product) => {
    return (
      (product.title || '').toLowerCase().includes((Search || '').toLowerCase()) ||
      (product.brand || '').toLowerCase().includes((Search || '').toLowerCase()) ||
      (product.category || '').toLowerCase().includes((Search || '').toLowerCase())
    )
  })

  return (
    <div className={`min-h-screen px-4 py-8 sm:px-6 lg:px-8 ${DarkMode ? "bg-slate-950 text-white" : "bg-slate-50 "} `}>

      <div className="max-w-7xl mx-auto">

        {/* Page Header */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-purple-700">
              ShopPeak Collection
            </p>

            <h1 className={`mt-2 text-3xl font-extrabold tracking-tight ${DarkMode ? "bg-slate-950 text-white" : "bg-slate-50 "} sm:text-4xl`}>
              Explore Products
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Find the perfect products for your everyday needs.
            </p>
          </div>

          {status === "succeeded" && (
            <p className="text-sm font-medium text-slate-500">
              {FilterProducts.length} Products Found
            </p>
          )}

        </div>

        {/* Loading */}
        {status === "loading" ? (

          <div className="flex min-h-72 flex-col items-center justify-center gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-purple-200 border-t-purple-700"></div>
            <p className="font-medium text-slate-600">
              Loading Products...
            </p>
          </div>

        ) : status === "failed" ? (

          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <h2 className="text-xl font-bold text-red-700">
              Something went wrong!
            </h2>
            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>
          </div>

        ) : FilterProducts.length > 0 ? (

          <>
            {/* Product Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {FilterProducts.map((product) => (

                <div
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >

                  {/* Product Image */}
                  <div className="relative flex h-56 items-center justify-center overflow-hidden bg-slate-100 p-6">
                    <button
                      onClick={() => dispatch(AddItems(product))}
                      className="absolute right-3 top-3 z-10 rounded-full bg-white p-2.5 text-slate-600 shadow-md transition hover:bg-red-50 hover:text-red-500 active:scale-95"
                    >
                      <Heart size={20} />
                    </button>
                    <Link to={`/product/${product.id}`}>
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="h-full w-full object-contain transition duration-500 group-hover:scale-110"
                      />
                    </Link>

                    <span className="absolute left-3 top-3 rounded-full bg-purple-700 px-3 py-1 text-xs font-semibold capitalize text-white">
                      {product.category}
                    </span>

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

                    {/* Add to Cart */}
                    <button
                      onClick={() => dispatch(AddtoCart(product))}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 py-3 font-semibold text-white transition hover:bg-purple-800 active:scale-95"
                    >
                      <ShoppingCart size={18} />
                      Add to Cart
                    </button>

                  </div>

                </div>

              ))}

            </div>
          </>

        ) : (

          /* No Products Found */
          <div className="flex min-h-96 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 text-center">

            <PackageSearch size={60} className="text-purple-300" />

            <h2 className="mt-5 text-2xl font-bold text-slate-800">
              No Products Found
            </h2>

            <p className="mt-2 max-w-md text-sm text-slate-500">
              We couldn't find any products matching "{Search}".
              Try searching with another product name or brand.
            </p>

          </div>

        )}

      </div>
    </div>
  )
}

export default Shop
