
import React from 'react'
import { NavLink } from 'react-router-dom'

const Categories = () => {
  return (
    <section className='w-full bg-slate-50 flex justify-center py-10 md:py-14'>

      <div className='w-[90%] max-w-7xl bg-white rounded-3xl p-5 sm:p-7 md:p-10 shadow-sm border border-slate-100'>

        {/* Heading Section */}
        <div className='flex flex-col md:flex-row justify-between items-center gap-5 mb-10'>

          <div className='text-center md:text-start'>
            <h1 className='text-slate-900 font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-tight'>
              Shop by Category
            </h1>

            <p className='text-slate-500 text-sm sm:text-base md:text-lg mt-2'>
              Find what you love, faster
            </p>
          </div>

          <button className='hidden md:flex h-11 px-7 rounded-full justify-center items-center bg-gradient-to-r from-blue-700 to-purple-700 text-white text-base font-semibold shadow-md shadow-purple-200 hover:shadow-lg hover:scale-105 transition-all duration-300'>
            View All Categories →
          </button>

        </div>

        {/* Categories Cards */}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-y-10 gap-x-4 justify-items-center'>

          <NavLink to="/mobiles">
            <div className='flex flex-col items-center w-24 sm:w-28 gap-3 group cursor-pointer'>
              <div className='h-24 w-24 sm:h-28 sm:w-28 flex justify-center items-center rounded-full overflow-hidden bg-slate-50 border border-slate-100 shadow-sm group-hover:shadow-xl group-hover:shadow-purple-200 group-hover:border-purple-300 group-hover:-translate-y-2 transition-all duration-300'>
                <img className='h-16 w-16 sm:h-20 sm:w-20 object-cover group-hover:scale-110 transition-transform duration-300' src='/Images/categories/mobile.webp' alt='Mobiles' />
              </div>
              <h1 className='text-sm sm:text-base font-semibold text-slate-700 group-hover:text-purple-700 transition-colors duration-300'>Mobiles</h1>
            </div>
          </NavLink>

          <NavLink to="/fashion">
            <div className='flex flex-col items-center w-24 sm:w-28 gap-3 group cursor-pointer'>
              <div className='h-24 w-24 sm:h-28 sm:w-28 flex justify-center items-center rounded-full overflow-hidden bg-slate-50 border border-slate-100 shadow-sm group-hover:shadow-xl group-hover:shadow-purple-200 group-hover:border-purple-300 group-hover:-translate-y-2 transition-all duration-300'>
                <img className='h-16 w-16 sm:h-20 sm:w-20 object-cover group-hover:scale-110 transition-transform duration-300' src='/Images/categories/dress.avif' alt='Fashion' />
              </div>
              <h1 className='text-sm sm:text-base font-semibold text-slate-700 group-hover:text-purple-700 transition-colors duration-300'>Dress</h1>
            </div>
          </NavLink>

          <NavLink to="/electronics">
            <div className='flex flex-col items-center w-24 sm:w-28 gap-3 group cursor-pointer'>
              <div className='h-24 w-24 sm:h-28 sm:w-28 flex justify-center items-center rounded-full overflow-hidden bg-slate-50 border border-slate-100 shadow-sm group-hover:shadow-xl group-hover:shadow-purple-200 group-hover:border-purple-300 group-hover:-translate-y-2 transition-all duration-300'>
                <img className='h-20 w-16 object-cover group-hover:scale-110 transition-transform duration-300' src='/Images/categories/headphone.webp' alt='Electronics' />
              </div>
              <h1 className='text-sm sm:text-base font-semibold text-slate-700 group-hover:text-purple-700 transition-colors duration-300'>Electronics</h1>
            </div>
          </NavLink>

          <NavLink to="/watches">
            <div className='flex flex-col items-center w-24 sm:w-28 gap-3 group cursor-pointer'>
              <div className='h-24 w-24 sm:h-28 sm:w-28 flex justify-center items-center rounded-full overflow-hidden bg-slate-50 border border-slate-100 shadow-sm group-hover:shadow-xl group-hover:shadow-purple-200 group-hover:border-purple-300 group-hover:-translate-y-2 transition-all duration-300'>
                <img className='h-20 w-16 object-cover group-hover:scale-110 transition-transform duration-300' src='/Images/categories/watch.webp' alt='Watches' />
              </div>
              <h1 className='text-sm sm:text-base font-semibold text-slate-700 group-hover:text-purple-700 transition-colors duration-300'>Watches</h1>
            </div>
          </NavLink>

          <NavLink to="/shoes">
            <div className='flex flex-col items-center w-24 sm:w-28 gap-3 group cursor-pointer'>
              <div className='h-24 w-24 sm:h-28 sm:w-28 flex justify-center items-center rounded-full overflow-hidden bg-slate-50 border border-slate-100 shadow-sm group-hover:shadow-xl group-hover:shadow-purple-200 group-hover:border-purple-300 group-hover:-translate-y-2 transition-all duration-300'>
                <img className='h-16 w-16 sm:h-20 sm:w-20 object-cover group-hover:scale-110 transition-transform duration-300' src='/Images/categories/puma.webp' alt='Shoes' />
              </div>
              <h1 className='text-sm sm:text-base font-semibold text-slate-700 group-hover:text-purple-700 transition-colors duration-300'>Shoes</h1>
            </div>
          </NavLink>

          <NavLink to="/gaming">
            <div className='flex flex-col items-center w-24 sm:w-28 gap-3 group cursor-pointer'>
              <div className='h-24 w-24 sm:h-28 sm:w-28 flex justify-center items-center rounded-full overflow-hidden bg-slate-50 border border-slate-100 shadow-sm group-hover:shadow-xl group-hover:shadow-purple-200 group-hover:border-purple-300 group-hover:-translate-y-2 transition-all duration-300'>
                <img className='h-16 w-16 sm:h-20 sm:w-20 object-cover group-hover:scale-110 transition-transform duration-300' src='/Images/categories/Gaming.webp' alt='Gaming' />
              </div>
              <h1 className='text-sm sm:text-base font-semibold text-slate-700 group-hover:text-purple-700 transition-colors duration-300'>Gaming</h1>
            </div>
          </NavLink>

          <NavLink to="/access">
            <div className='flex flex-col items-center w-24 sm:w-28 gap-3 group cursor-pointer'>
              <div className='h-24 w-24 sm:h-28 sm:w-28 flex justify-center items-center rounded-full overflow-hidden bg-slate-50 border border-slate-100 shadow-sm group-hover:shadow-xl group-hover:shadow-purple-200 group-hover:border-purple-300 group-hover:-translate-y-2 transition-all duration-300'>
                <img className='h-16 w-16 sm:h-20 sm:w-20 object-cover group-hover:scale-110 transition-transform duration-300' src='/Images/categories/handbag.webp' alt='Accessories' />
              </div>
              <h1 className='text-sm sm:text-base font-semibold text-slate-700 group-hover:text-purple-700 transition-colors duration-300'>Accessories</h1>
            </div>
          </NavLink>

          <NavLink to="/beauty">
            <div className='flex flex-col items-center w-24 sm:w-28 gap-3 group cursor-pointer'>
              <div className='h-24 w-24 sm:h-28 sm:w-28 flex justify-center items-center rounded-full overflow-hidden bg-slate-50 border border-slate-100 shadow-sm group-hover:shadow-xl group-hover:shadow-purple-200 group-hover:border-purple-300 group-hover:-translate-y-2 transition-all duration-300'>
                <img className='h-16 w-16 sm:h-20 sm:w-20 object-cover group-hover:scale-110 transition-transform duration-300' src='/Images/categories/beautyproduct.webp' alt='Beauty' />
              </div>
              <h1 className='text-sm sm:text-base font-semibold text-slate-700 group-hover:text-purple-700 transition-colors duration-300'>Beauty</h1>
            </div>
          </NavLink>

        </div>

      </div>

    </section>
  )
}

export default Categories
