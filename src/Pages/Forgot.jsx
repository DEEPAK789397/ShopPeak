
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ArrowLeft, KeyRound, ShoppingBag } from 'lucide-react'

const ForgotPassword = () => {

    const [mail, SetMail] = useState("")

    const Handledata = (e) => {
        e.preventDefault()

        console.log("Reset email:", mail)
    }

    return (
        <div className='min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10'>

            <div className='w-full max-w-md bg-white rounded-3xl shadow-xl p-7 sm:p-10'>

                {/* Logo */}
                <Link to='/login' className='flex items-center justify-center gap-3 mb-10'>
                    <div className='w-12 h-12 bg-purple-100 text-purple-700 rounded-xl flex items-center justify-center'>
                        <ShoppingBag size={25} />
                    </div>

                    <h1 className='text-2xl font-bold text-slate-900'>
                        Shop<span className='text-purple-700'>Peak</span>
                    </h1>
                </Link>

                {/* Icon */}
                <div className='w-16 h-16 mx-auto rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mb-6'>
                    <KeyRound size={30} />
                </div>

                {/* Heading */}
                <div className='text-center mb-8'>
                    <h2 className='text-3xl font-bold text-slate-900 mb-3'>
                        Forgot Password?
                    </h2>

                    <p className='text-slate-500 leading-relaxed'>
                        Don't worry! Enter your registered email address and we'll help you reset your password.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={Handledata} className='space-y-5'>

                    <div className='space-y-2'>
                        <label className='text-sm font-semibold text-slate-700'>
                            Email Address
                        </label>

                        <div className='relative'>
                            <Mail size={19} className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400' />

                            <input
                                type='email'
                                value={mail}
                                onChange={(e) => SetMail(e.target.value)}
                                placeholder='Enter your registered email'
                                required
                                className='w-full h-14 pl-12 pr-4 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all'
                            />
                        </div>
                    </div>

                    <button
                        type='submit'
                        className='w-full h-14 flex items-center justify-center gap-3 bg-gradient-to-r from-purple-700 to-indigo-700 text-white font-semibold rounded-xl hover:from-purple-800 hover:to-indigo-800 shadow-lg shadow-purple-500/20 transition-all duration-300'
                    >
                        Send Reset Link
                    </button>

                </form>

                {/* Back to Login */}
                <Link
                    to='/login'
                    className='flex items-center justify-center gap-2 mt-8 text-sm font-semibold text-slate-600 hover:text-purple-700 transition'
                >
                    <ArrowLeft size={17} />
                    Back to Login
                </Link>

            </div>

        </div>
    )
}

export default ForgotPassword
