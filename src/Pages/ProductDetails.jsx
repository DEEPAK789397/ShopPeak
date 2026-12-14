
import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import {
  Heart,
  ShoppingCart,
  Star,
  Truck,
  RotateCcw,
  ShieldCheck
} from 'lucide-react'

import { AddtoCart } from '../redux/CartSlice'
import { AddItems } from '../redux/WishSlice'
import { AddOrder } from '../redux/OrderSlice'

const ProductDetails = () => {

  const { id } = useParams()
  const dispatch = useDispatch()

  // Get products from Redux
  const { items, status, error } = useSelector(
    (state) => state.products
  )

  // Find selected product
  const Product = items.find(
    (item) => item.id === Number(id)
  )

  // States
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(null)

  // Reset image and quantity when product changes
  useEffect(() => {
    setSelectedImage(null)
    setQuantity(1)
  }, [id])

  // Add selected quantity to cart
  const HandleAddToCart = () => {
    if (!Product || Product.stock <= 0) return

    for (let i = 0; i < quantity; i++) {
      dispatch(AddtoCart(Product))
    }
  }

  // Loading State
  if (status === "loading" || status === "idle") {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-semibold">
          Loading Product...
        </h2>
      </div>
    )
  }

  // Error State
  if (status === "failed") {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-semibold text-red-500">
          {error}
        </h2>
      </div>
    )
  }

  // Product Not Found
  if (!Product) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-semibold">
          Product Not Found!
        </h2>
      </div>
    )
  }

  // Calculate original price before discount
  const originalPrice = Product.discountPercentage > 0
    ? Product.price / (1 - Product.discountPercentage / 100)
    : Product.price

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

        {/* LEFT SECTION - PRODUCT IMAGES */}
        <div>

          {/* Main Image */}
          <div className="relative flex items-center justify-center rounded-2xl bg-slate-100 p-6 sm:p-8">

            <img
              src={selectedImage || Product.thumbnail}
              alt={Product.title}
              className="h-72 w-full object-contain sm:h-96"
            />

            {/* Wishlist Button */}
            <button
              type="button"
              onClick={() => dispatch(AddItems(Product))}
              className="absolute right-3 top-3 z-10 rounded-full bg-white p-3 text-slate-600 shadow-md transition hover:bg-red-50 hover:text-red-500 active:scale-95"
              aria-label="Add to wishlist"
            >
              <Heart size={21} />
            </button>

            {/* Discount Badge */}
            {Product.discountPercentage > 0 && (
              <span className="absolute left-3 top-3 rounded-lg bg-red-500 px-3 py-1 text-sm font-semibold text-white">
                -{Math.round(Product.discountPercentage)}%
              </span>
            )}

          </div>

          {/* Sub Images */}
          <div className="mt-4 flex flex-wrap gap-3">

            {Product.images?.map((image, index) => (

              <button
                key={index}
                type="button"
                onClick={() => setSelectedImage(image)}
                className={`flex h-20 w-20 items-center justify-center rounded-xl border-2 bg-slate-100 p-2 transition ${(selectedImage || Product.thumbnail) === image
                  ? "border-purple-700"
                  : "border-slate-200 hover:border-purple-400"
                  }`}
              >
                <img
                  src={image}
                  alt={`${Product.title} - ${index + 1}`}
                  className="h-full w-full object-contain"
                />
              </button>

            ))}

          </div>

        </div>

        {/* RIGHT SECTION - PRODUCT INFORMATION */}
        <div className="flex flex-col">

          {/* Category */}
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-purple-700">
            {Product.category}
          </p>

          {/* Title */}
          <h1 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            {Product.title}
          </h1>

          {/* Rating */}
          <div className="mt-4 flex items-center gap-2">

            <Star
              size={20}
              fill="currentColor"
              className="text-amber-500"
            />

            <span className="font-semibold text-slate-800">
              {Product.rating}
            </span>

            <span className="text-sm text-slate-500">
              ({Product.reviews?.length || 0} reviews)
            </span>

          </div>

          {/* Price */}
          <div className="mt-6 flex flex-wrap items-center gap-3">

            <span className="text-3xl font-extrabold text-purple-700">
              ₹{Product.price.toLocaleString('en-IN')}
            </span>

            {Product.discountPercentage > 0 && (
              <>
                <span className="text-lg text-slate-400 line-through">
                  ₹{Math.round(originalPrice).toLocaleString('en-IN')}
                </span>

                <span className="rounded-lg bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                  {Math.round(Product.discountPercentage)}% OFF
                </span>
              </>
            )}

          </div>

          {/* Description */}
          <p className="mt-6 leading-relaxed text-slate-600">
            {Product.description}
          </p>

          {/* Stock */}
          <div className="mt-5">

            <span className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${Product.stock > 0
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
              }`}>
              {Product.stock > 0
                ? `In Stock (${Product.stock} available)`
                : "Out of Stock"}
            </span>

          </div>

          {/* Quantity Selector */}
          <div className="mt-8">

            <p className="mb-3 font-semibold text-slate-800">
              Quantity
            </p>

            <div className="flex items-center gap-4">

              <button
                type="button"
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                disabled={quantity <= 1 || Product.stock <= 0}
                className="rounded-lg border border-slate-300 px-4 py-2 text-lg font-semibold disabled:opacity-40"
              >
                -
              </button>

              <span className="min-w-8 text-center text-lg font-semibold">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => setQuantity(q => Math.min(Product.stock, q + 1))}
                disabled={quantity >= Product.stock}
                className="rounded-lg border border-slate-300 px-4 py-2 text-lg font-semibold disabled:opacity-40"
              >
                +
              </button>

            </div>

          </div>

          {/* Add to Cart */}
          <button
            type="button"
            onClick={HandleAddToCart}
            disabled={Product.stock <= 0}
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-purple-700 py-4 font-semibold text-white transition hover:bg-purple-800 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingCart size={21} />
            Add to Cart
          </button>

          <button
            type="button"
            onClick={() => {
              console.log("Order button clicked")

              const orderData = {
                id: crypto.randomUUID(),
                items: [{ ...Product, quantity }],
                total: Product.price * quantity,
                status: "Processing",
                date: new Date().toISOString()
              }

              console.log("Order Data:", orderData)

              dispatch(AddOrder(orderData))

              console.log("Order dispatched successfully")
            }}
            disabled={Product.stock <= 0}
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-purple-700 py-4 font-semibold text-white transition hover:bg-purple-800 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingCart size={21} />
            Order
          </button>


          {/* Shipping Information */}
          <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">

            <div className="flex items-center gap-3">
              <Truck className="text-purple-700" size={22} />
              <div>
                <p className="font-semibold text-slate-800">
                  Shipping Information
                </p>
                <p className="text-sm text-slate-500">
                  {Product.shippingInformation || "Shipping details unavailable"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <RotateCcw className="text-purple-700" size={22} />
              <div>
                <p className="font-semibold text-slate-800">
                  Return Policy
                </p>
                <p className="text-sm text-slate-500">
                  {Product.returnPolicy || "Return details unavailable"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck className="text-purple-700" size={22} />
              <div>
                <p className="font-semibold text-slate-800">
                  Warranty Information
                </p>
                <p className="text-sm text-slate-500">
                  {Product.warrantyInformation || "Warranty details unavailable"}
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* CUSTOMER REVIEWS */}
      {Product.reviews?.length > 0 && (

        <section className="mt-16">

          <h2 className="mb-6 text-2xl font-bold text-slate-900">
            Customer Reviews
          </h2>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {Product.reviews.map((review, index) => (

              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >

                <div className="mb-3 flex items-center gap-2 text-amber-500">
                  <Star size={18} fill="currentColor" />
                  <span className="font-semibold">
                    {review.rating} / 5
                  </span>
                </div>

                <p className="font-semibold text-slate-800">
                  {review.reviewerName}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {review.comment}
                </p>

              </div>

            ))}

          </div>

        </section>

      )}

    </div>
  )
}

export default ProductDetails
