
import { useDispatch, useSelector } from 'react-redux'
import { RemoveItem, IncreaseProduct, DecrementItems } from '../redux/CartSlice'
import { ShoppingBag, Trash2, Plus, Minus, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'

const Cart = ({ DarkMode }) => {
  const dispatch = useDispatch()
  const CartItems = useSelector(state => state.cart.items)

  const Total = CartItems.reduce((total, item) => {
    return total + (item.price * item.quantity)
  }, 0)

  const TotalItems = CartItems.reduce((total, item) => {
    return total + item.quantity
  }, 0)

  return (
    <div className={`min-h-screen ${DarkMode ? "bg-slate-950 text-white" : "bg-slate-50 "} px-4 py-10 sm:px-6 lg:px-10`}>

      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}
        <div className="mb-10">
          <p className="text-sm font-semibold text-purple-700 mb-2">
            SHOPPEAK STORE
          </p>

          <h1 className={`text-3xl sm:text-4xl font-bold ${DarkMode ? "bg-slate-950 text-white" : "bg-slate-50 "}`}>
            Shopping Cart
          </h1>

          <p className="text-slate-500 mt-2">
            You have {TotalItems} items in your cart.
          </p>
        </div>

        {CartItems.length === 0 ? (

          /* Empty Cart */
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 py-16 px-5 text-center">

            <div className="w-20 h-20 mx-auto bg-purple-100 rounded-full flex items-center justify-center">
              <ShoppingBag size={36} className="text-purple-700" />
            </div>

            <h2 className="text-2xl font-bold text-slate-800 mt-6">
              Your cart is empty!
            </h2>

            <p className="text-slate-500 mt-2">
              Looks like you haven't added anything to your cart yet.
            </p>

          </div>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Cart Products */}
            <div className="lg:col-span-2 space-y-5">

              {CartItems.map((product) => (

                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 sm:p-5 flex flex-col sm:flex-row gap-5 hover:shadow-md transition"
                >

                  {/* Product Image */}
                  <div className="h-44 sm:h-40 sm:w-40 shrink-0 bg-slate-50 rounded-xl p-4 flex items-center justify-center">
                    <Link to={`/product/${product.id}`}>
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="w-full h-52 object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 flex flex-col">

                    <div>
                      <h2 className="text-lg font-bold text-slate-800">
                        {product.title}
                      </h2>

                      <p className="text-sm text-slate-500 mt-2 line-clamp-2">
                        {product.description}
                      </p>

                      <p className="text-yellow-500 text-sm mt-2">
                        ⭐ {product.rating}
                      </p>

                      <p className="text-xl font-bold text-purple-700 mt-3">
                        ₹{product.price.toLocaleString('en-IN')}
                      </p>
                    </div>

                    {/* Quantity and Remove */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mt-5">

                      <div className="flex items-center gap-4 border border-slate-200 rounded-lg px-3 py-2">

                        <button
                          onClick={() => dispatch(DecrementItems(product))}
                          className="text-slate-600 hover:text-purple-700"
                        >
                          <Minus size={16} />
                        </button>

                        <span className="font-semibold text-slate-800">
                          {product.quantity}
                        </span>

                        <button
                          onClick={() => dispatch(IncreaseProduct(product))}
                          className="text-slate-600 hover:text-purple-700"
                        >
                          <Plus size={16} />
                        </button>

                      </div>

                      <button
                        onClick={() => dispatch(RemoveItem(product))}
                        className="flex items-center gap-2 text-sm font-medium text-red-500 hover:text-red-700 transition"
                      >
                        <Trash2 size={16} />
                        Remove
                      </button>

                    </div>

                    <p className="text-sm text-slate-500 mt-4">
                      Subtotal:
                      <span className="font-bold text-slate-800 ml-2">
                        ₹{(product.price * product.quantity).toLocaleString('en-IN')}
                      </span>
                    </p>

                  </div>

                </div>

              ))}

            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">

              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 lg:sticky lg:top-28">

                <h2 className="text-xl font-bold text-slate-900">
                  Order Summary
                </h2>

                <div className="flex justify-between mt-6 text-slate-600">
                  <span>Total Items</span>
                  <span className="font-semibold">{TotalItems}</span>
                </div>

                <div className="flex justify-between mt-4 text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">
                    ₹{Total.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex justify-between mt-4 text-slate-600">
                  <span>Shipping</span>
                  <span className="text-green-600 font-semibold">Free</span>
                </div>

                <div className="border-t border-slate-200 mt-6 pt-5 flex justify-between">
                  <span className="text-lg font-bold text-slate-900">
                    Total
                  </span>

                  <span className="text-xl font-bold text-purple-700">
                    ₹{Total.toLocaleString('en-IN')}
                  </span>
                </div>

                <button className="w-full mt-7 bg-purple-700 hover:bg-purple-800 text-white font-semibold py-3 rounded-xl transition">
                  Proceed to Checkout
                </button>

                <p className="text-xs text-center text-slate-400 mt-4">
                  Secure checkout experience
                </p>

              </div>

            </div>

          </div>

        )}

      </div>
    </div>
  )
}

export default Cart
