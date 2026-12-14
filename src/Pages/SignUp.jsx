
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, ShoppingBag } from 'lucide-react'

const Signup = () => {
    const navigate = useNavigate()

    const [Showpassword, setShowpassword] = useState(false)
    const [ShowConfirmPassword, setShowConfirmPassword] = useState(false)

    const [name, setName] = useState("")
    const [mail, SetMail] = useState("")
    const [password, setPassword] = useState("")
    const [ConfirmPassword, setConfirmPassword] = useState("")

    const Handledata = (e) => {
        e.preventDefault()

        console.log("Name:", name)
        console.log("Email:", mail)
        console.log("Password:", password)
        console.log("Confirm Password:", ConfirmPassword)
    }

    return (
        <div className='min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10'>

            <div className='w-full max-w-6xl min-h-[700px] bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2'>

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
                            Join Our Community
                        </span>

                        <h2 className='text-4xl sm:text-5xl font-bold leading-tight mb-6'>
                            Start Your <br />
                            Shopping Journey!
                        </h2>

                        <p className='text-slate-300 text-base sm:text-lg leading-relaxed max-w-md'>
                            Create your ShopPeak account and discover amazing products, exclusive deals and a better shopping experience.
                        </p>
                    </div>

                    {/* Footer */}
                    <p className='relative z-10 text-sm text-slate-400'>
                        © 2026 ShopPeak. All rights reserved.
                    </p>

                </div>


                {/* Right Section */}
                <div className='flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16'>

                    <div className='max-w-md w-full mx-auto'>

                        <div className='mb-8'>
                            <h2 className='text-3xl font-bold text-slate-900 mb-3'>
                                Create Your Account
                            </h2>

                            <p className='text-slate-500'>
                                Enter your details to get started with ShopPeak.
                            </p>
                        </div>


                        <form onSubmit={Handledata} className='space-y-5'>

                            {/* Full Name */}
                            <div className='space-y-2'>
                                <label className='text-sm font-semibold text-slate-700'>
                                    Full Name
                                </label>

                                <div className='relative'>
                                    <User size={19} className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400' />

                                    <input
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        type='text'
                                        placeholder='Enter your full name'
                                        required
                                        className='w-full h-13 pl-12 pr-4 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all'
                                    />
                                </div>
                            </div>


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
                                        className='w-full h-13 pl-12 pr-4 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all'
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
                                        placeholder='Create a password'
                                        required
                                        className='w-full h-13 pl-12 pr-12 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all'
                                    />

                                    <button
                                        type='button'
                                        onClick={() => setShowpassword(!Showpassword)}
                                        className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-purple-600'
                                    >
                                        {Showpassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>


                            {/* Confirm Password */}
                            <div className='space-y-2'>
                                <label className='text-sm font-semibold text-slate-700'>
                                    Confirm Password
                                </label>

                                <div className='relative'>
                                    <Lock size={19} className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400' />

                                    <input
                                        value={ConfirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        type={ShowConfirmPassword ? "text" : "password"}
                                        placeholder='Confirm your password'
                                        required
                                        className='w-full h-13 pl-12 pr-12 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all'
                                    />

                                    <button
                                        type='button'
                                        onClick={() => setShowConfirmPassword(!ShowConfirmPassword)}
                                        className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-purple-600'
                                    >
                                        {ShowConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>


                            {/* Signup Button */}
                            <button navigate="/signup"
                                type='submit'
                                className='w-full h-14 flex items-center justify-center gap-3 bg-gradient-to-r from-purple-700 to-indigo-700 text-white font-semibold rounded-xl hover:from-purple-800 hover:to-indigo-800 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/30 transition-all duration-300'
                            >
                                Create Account
                                <ArrowRight size={20} />
                            </button>

                        </form>


                        {/* Login Link */}
                        <p className='text-center text-sm text-slate-500 mt-7'>
                            Already have an account?{' '}
                            <Link
                                to='/login'
                                className='font-bold text-purple-700 hover:text-purple-900 transition'
                            >
                                Login
                            </Link>
                        </p>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Signup
