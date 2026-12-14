
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, ArrowRight, ShoppingBag } from 'lucide-react'

const Login = () => {

    const [Showpassword, setShowpassword] = useState(false)
    const [mail, SetMail] = useState("")
    const [password, setPassword] = useState("")

    const Handledata = (e) => {
        e.preventDefault()

        console.log("Email:", mail)
        console.log("Password:", password)
    }

    return (
        <div className='min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10'>

            <div className='w-full max-w-6xl min-h-[650px] bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2'>

                {/* Left Section */}
                <div className='relative bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-white flex flex-col justify-between p-8 sm:p-12 overflow-hidden'>

                    {/* Background Decoration */}
                    <div className='absolute -top-24 -right-24 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl'></div>
                    <div className='absolute -bottom-24 -left-24 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl'></div>

                    {/* Logo */}
                    <div className='relative z-10 flex items-center gap-3'>
                        <div className='w-12 h-12 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center'>
                            <ShoppingBag size={25} />
                        </div>

                        <h1 className='text-2xl font-bold tracking-wide'>
                            Shop<span className='text-purple-400'>Peak</span>
                        </h1>
                    </div>

                    {/* Welcome Content */}
                    <div className='relative z-10 my-12 md:my-0'>
                        <span className='inline-block px-4 py-2 bg-purple-500/20 border border-purple-400/20 rounded-full text-sm text-purple-200 mb-6'>
                            Your Shopping Destination
                        </span>

                        <h2 className='text-4xl sm:text-5xl font-bold leading-tight mb-6'>
                            Welcome <br />
                            Back!
                        </h2>

                        <p className='text-slate-300 text-base sm:text-lg leading-relaxed max-w-md'>
                            Discover amazing products and enjoy a seamless shopping experience with ShopPeak.
                        </p>

                        <div className='mt-10 flex items-center gap-3'>
                            <div className='flex -space-x-3'>
                                <div className='w-10 h-10 rounded-full bg-purple-400 border-2 border-slate-900'></div>
                                <div className='w-10 h-10 rounded-full bg-indigo-400 border-2 border-slate-900'></div>
                                <div className='w-10 h-10 rounded-full bg-pink-400 border-2 border-slate-900'></div>
                            </div>

                            <p className='text-sm text-slate-300'>
                                Your favorite products, all in one place.
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <p className='relative z-10 text-sm text-slate-400'>
                        © 2026 ShopPeak. All rights reserved.
                    </p>

                </div>


                {/* Right Section */}
                <div className='flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16'>

                    <div className='max-w-md w-full mx-auto'>

                        <div className='mb-10'>
                            <h2 className='text-3xl font-bold text-slate-900 mb-3'>
                                Login to your account
                            </h2>

                            <p className='text-slate-500'>
                                Welcome back! Please enter your details.
                            </p>
                        </div>


                        <form onSubmit={Handledata} className='space-y-6'>

                            {/* Email */}
                            <div className='space-y-2'>
                                <label className='text-sm font-semibold text-slate-700'>
                                    Email Address
                                </label>

                                <div className='relative'>
                                    <Mail size={19} className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400' />

                                    <input
                                        value={mail}
                                        onChange={(e) => SetMail(e.target.value)}
                                        type='email'
                                        placeholder='Enter your email'
                                        required
                                        className='w-full h-14 pl-12 pr-4 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all'
                                    />
                                </div>
                            </div>


                            {/* Password */}
                            <div className='space-y-2'>
                                <label className='text-sm font-semibold text-slate-700'>
                                    Password
                                </label>

                                <div className='relative'>
                                    <Lock size={19} className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400' />

                                    <input
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        type={Showpassword ? "text" : "password"}
                                        placeholder='Enter your password'
                                        required
                                        className='w-full h-14 pl-12 pr-12 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all'
                                    />

                                    <button
                                        type='button'
                                        onClick={() => setShowpassword(!Showpassword)}
                                        className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-purple-600 transition'
                                    >
                                        {Showpassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>


                            {/* Forgot Password */}
                            <div className='flex justify-end'>
                                <Link
                                    to='/forgot'
                                    className='text-sm font-semibold text-purple-700 hover:text-purple-900 transition'
                                >
                                    Forgot Password?
                                </Link>
                            </div>


                            {/* Login Button */}
                            <button
                                type='submit'
                                className='w-full h-14 flex items-center justify-center gap-3 bg-gradient-to-r from-purple-700 to-indigo-700 text-white font-semibold rounded-xl hover:from-purple-800 hover:to-indigo-800 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/30 transition-all duration-300'
                            >
                                Login to your account
                                <ArrowRight size={20} />
                            </button>

                        </form>


                        {/* Signup Link */}
                        <p className='text-center text-sm text-slate-500 mt-8'>
                            Don't have an account?{' '}
                            <Link
                                to='/signup'
                                className='font-bold text-purple-700 hover:text-purple-900 transition'
                            >
                                Sign Up
                            </Link>
                        </p>


                        {/* Bottom Text */}
                        <div className='mt-10 flex items-center gap-4'>
                            <div className='h-px flex-1 bg-slate-200'></div>
                            <span className='text-xs text-slate-400'>SHOP SMART WITH SHOPPEAK</span>
                            <div className='h-px flex-1 bg-slate-200'></div>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Login
