
import React from 'react'
import { Star, Heart, ShoppingCart } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { AddItems } from '../redux/WishSlice'
import { AddtoCart } from '../redux/CartSlice'

const TrendingProduct = ({ DarkMode }) => {
  const iPhone = {
    id: 101,
    title: "iPhone 18 Pro",
    price: 120000,
    thumbnail: "/Images/categories/trendmobile.webp",
    rating: 4.8,
    category: "smartphones"
  }
  const PumaNitro = {
    id: 102,
    title: "Puma Nitro",
    price: 30000,
    thumbnail: "/Images/categories/puma.webp",
    rating: 4.8,
    category: "mens-shoes"
  }

  const AppleHeadphone = {
    id: 103,
    title: "Apple Headphone",
    price: 80000,
    thumbnail: "/Images/categories/headphone.jpg",
    rating: 4.8,
    category: "mobile-accessories"
  }

  const SkyBag = {
    id: 104,
    title: "Sky Bag",
    price: 6000,
    thumbnail: "/Images/categories/skybag.webp",
    rating: 4.8,
    category: "accessories"
  }

  const FireBoltWatch = {
    id: 105,
    title: "Fire Bolt Watch",
    price: 1800,
    thumbnail: "/Images/categories/firebolt.webp",
    rating: 4.8,
    category: "mens-watches"
  }
  const dispatch = useDispatch()
  return (
    <section className={`w-full bg-slate-50 py-12 md:py-16`}>

      <div className='max-w-7xl mx-auto px-5 mb-10 text-center'>
        <h1 className='text-3xl md:text-4xl font-bold text-slate-900'>
          Trending Products
        </h1>
        <p className='text-slate-500 text-lg mt-2'>
          Top picks for you
        </p>
      </div>

      <div className='max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 justify-items-center gap-6 px-5'>

        <div className='group w-full max-w-64 bg-white shadow-sm border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300'>
          <div className='relative h-52 w-full bg-slate-100 flex justify-center items-center overflow-hidden'>
            <img
              className='h-full w-full object-contain p-3 group-hover:scale-110 transition-transform duration-500'
              src='/Images/categories/trendmobile.webp'
              alt='iPhone 18 Pro'
            />
            <div className='absolute top-3 right-3 flex flex-col gap-3'>
              <button onClick={() => dispatch(AddItems(iPhone))}
                className='bg-white p-2 rounded-full shadow-md hover:bg-red-50 hover:text-red-500 transition'>
                <Heart className='text-black' size={18} />
              </button>
              <p className='text-sm bg-green-500 rounded-full px-3 py-1 text-white font-semibold'>
                -20%
              </p>
            </div>
          </div>
          <div className='p-4'>
            <h1 className='text-base font-bold mb-2 text-slate-900 group-hover:text-purple-800 transition-colors'>
              iPhone 18 Pro
            </h1>
            <p className='text-sm flex items-center gap-2 mb-3 text-slate-600'>
              <Star size={18} className='text-yellow-400 fill-yellow-400' />
              <span>4.8</span>
              <span>(12k reviews)</span>
            </p>
            <div className='flex items-center gap-3 mb-3'>
              <h2 className='text-purple-800 font-bold text-xl'>
                ₹1,20,000
              </h2>
              <p className='text-slate-500 line-through text-sm'>
                ₹1,50,000
              </p>
            </div>
            <button onClick={() => dispatch(AddtoCart(iPhone))}
              className='w-full text-base font-semibold flex justify-center items-center gap-2 bg-purple-800 text-white rounded-lg p-3 hover:bg-purple-900 active:scale-95 transition'>
              <ShoppingCart size={18} />
              Add to Cart
            </button>
          </div>
        </div>

        <div className='group w-full max-w-64 bg-white shadow-sm border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300'>
          <div className='relative h-52 w-full bg-slate-100 flex justify-center items-center overflow-hidden'>
            <img className='h-full w-full object-contain p-3 group-hover:scale-110 transition-transform duration-500' src='/Images/categories/puma.webp' alt='Puma Nitro' />
            <div className='absolute top-3 right-3 flex flex-col gap-3'>
              <button onClick={() => dispatch(AddItems(PumaNitro))}
                className='bg-white p-2 rounded-full shadow-md hover:bg-red-50 hover:text-red-500 transition'><Heart className='text-black' size={18} /></button>
              <p className='text-sm bg-green-500 rounded-full px-3 py-1 text-white font-semibold'>-20%</p>
            </div>
          </div>
          <div className='p-4'>
            <h1 className='text-base font-bold mb-2 text-slate-900 group-hover:text-purple-800 transition-colors'>Puma Nitro</h1>
            <p className='text-sm flex items-center gap-2 mb-3 text-slate-600'><Star size={18} className='text-yellow-400 fill-yellow-400' /><span>4.8</span><span>(12k reviews)</span></p>
            <div className='flex items-center gap-3 mb-3'>
              <h2 className='text-purple-800 font-bold text-xl'>₹30,000</h2>
              <p className='text-slate-500 line-through text-sm'>₹50,0000</p>
            </div>
            <button onClick={() => dispatch(AddtoCart(PumaNitro))} className='w-full text-base font-semibold flex justify-center items-center gap-2 bg-purple-800 text-white rounded-lg p-3 hover:bg-purple-900 active:scale-95 transition'><ShoppingCart size={18} />Add to Cart</button>
          </div>
        </div>

        <div className='group w-full max-w-64 bg-white shadow-sm border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300'>
          <div className='relative h-52 w-full bg-slate-100 flex justify-center items-center overflow-hidden'>
            <img className='h-full w-full object-contain p-3 group-hover:scale-110 transition-transform duration-500' src='/Images/categories/headphone.jpg' alt='Apple Headphone' />
            <div className='absolute top-3 right-3 flex flex-col gap-3'>
              <button onClick={() => dispatch(AddItems(AppleHeadphone))} className='bg-white p-2 rounded-full shadow-md hover:bg-red-50 hover:text-red-500 transition'><Heart className='text-black' size={18} /></button>
              <p className='text-sm bg-green-500 rounded-full px-3 py-1 text-white font-semibold'>-20%</p>
            </div>
          </div>
          <div className='p-4'>
            <h1 className='text-base font-bold mb-2 text-slate-900 group-hover:text-purple-800 transition-colors'>Apple Headphone</h1>
            <p className='text-sm flex items-center gap-2 mb-3 text-slate-600'><Star size={18} className='text-yellow-400 fill-yellow-400' /><span>4.8</span><span>(12k reviews)</span></p>
            <div className='flex items-center gap-3 mb-3'>
              <h2 className='text-purple-800 font-bold text-xl'>₹80,000</h2>
              <p className='text-slate-500 line-through text-sm'>₹1,00,000</p>
            </div>
            <button onClick={() => dispatch(AddtoCart(AppleHeadphone))} className='w-full text-base font-semibold flex justify-center items-center gap-2 bg-purple-800 text-white rounded-lg p-3 hover:bg-purple-900 active:scale-95 transition'><ShoppingCart size={18} />Add to Cart</button>
          </div>
        </div>

        <div className='group w-full max-w-64 bg-white shadow-sm border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300'>
          <div className='relative h-52 w-full bg-slate-100 flex justify-center items-center overflow-hidden'>
            <img className='h-full w-full object-contain p-3 group-hover:scale-110 transition-transform duration-500' src='/Images/categories/skybag.webp' alt='Sky Bag' />
            <div className='absolute top-3 right-3 flex flex-col gap-3'>
              <button onClick={() => dispatch(AddItems(SkyBag))} className='bg-white p-2 rounded-full shadow-md hover:bg-red-50 hover:text-red-500 transition'><Heart className='text-black' size={18} /></button>
              <p className='text-sm bg-green-500 rounded-full px-3 py-1 text-white font-semibold'>-20%</p>
            </div>
          </div>
          <div className='p-4'>
            <h1 className='text-base font-bold mb-2 text-slate-900 group-hover:text-purple-800 transition-colors'>Sky Bag</h1>
            <p className='text-sm flex items-center gap-2 mb-3 text-slate-600'><Star size={18} className='text-yellow-400 fill-yellow-400' /><span>4.8</span><span>(12k reviews)</span></p>
            <div className='flex items-center gap-3 mb-3'>
              <h2 className='text-purple-800 font-bold text-xl'>₹6,000</h2>
              <p className='text-slate-500 line-through text-sm'>₹4,000</p>
            </div>
            <button onClick={() => dispatch(AddtoCart(SkyBag))} className='w-full text-base font-semibold flex justify-center items-center gap-2 bg-purple-800 text-white rounded-lg p-3 hover:bg-purple-900 active:scale-95 transition'><ShoppingCart size={18} />Add to Cart</button>
          </div>
        </div>

        <div className='group w-full max-w-64 bg-white shadow-sm border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300'>
          <div className='relative h-52 w-full bg-slate-100 flex justify-center items-center overflow-hidden'>
            <img className='h-full w-full object-contain p-3 group-hover:scale-110 transition-transform duration-500' src='/Images/categories/firebolt.webp' alt='Fire Bolt Watch' />
            <div className='absolute top-3 right-3 flex flex-col gap-3'>
              <button onClick={() => dispatch(AddItems(FireBoltWatch))} className='bg-white p-2 rounded-full shadow-md hover:bg-red-50 hover:text-red-500 transition'><Heart className='text-black' size={18} /></button>
              <p className='text-sm bg-green-500 rounded-full px-3 py-1 text-white font-semibold'>-20%</p>
            </div>
          </div>
          <div className='p-4'>
            <h1 className='text-base font-bold mb-2 text-slate-900 group-hover:text-purple-800 transition-colors'>Fire Bolt Watch</h1>
            <p className='text-sm flex items-center gap-2 mb-3 text-slate-600'><Star size={18} className='text-yellow-400 fill-yellow-400' /><span>4.8</span><span>(12k reviews)</span></p>
            <div className='flex items-center gap-3 mb-3'>
              <h2 className='text-purple-800 font-bold text-xl'>₹1800</h2>
              <p className='text-slate-500 line-through text-sm'>₹3000</p>
            </div>
            <button onClick={() => dispatch(AddtoCart(FireBoltWatch))} className='w-full text-base font-semibold flex justify-center items-center gap-2 bg-purple-800 text-white rounded-lg p-3 hover:bg-purple-900 active:scale-95 transition'><ShoppingCart size={18} />Add to Cart</button>
          </div>
        </div>

      </div>
    </section>
  )
}

export default TrendingProduct
