
import React from 'react'
import { ShoppingCart, ArrowRight, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
    const Navigate = useNavigate()

    return (
        <section className="w-full bg-slate-950 text-white overflow-hidden">

            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-20">

                <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-16">

                    {/* Left Content */}
                    <div className="text-center md:text-left">

                        <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300 mb-6">
                            <Sparkles size={16} />
                            Discover Your Perfect Style
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                            Upgrade Your
                            <span className="block text-purple-400">
                                Everyday Style
                            </span>
                            With ShopPeak
                        </h1>

                        <p className="mt-6 text-sm sm:text-base text-slate-400 leading-relaxed max-w-lg mx-auto md:mx-0">
                            Explore the latest trends and discover quality products
                            that perfectly match your style and lifestyle.
                        </p>

                        <div className="flex flex-col min-[400px]:flex-row justify-center md:justify-start gap-4 mt-8">

                            <button
                                onClick={() => Navigate("/shop")}
                                className="flex items-center justify-center gap-3 rounded-xl bg-purple-600 hover:bg-purple-500 px-7 py-3.5 font-semibold transition"
                            >
                                Shop Now
                                <ShoppingCart size={19} />
                            </button>

                            <button
                                onClick={() => Navigate("/categories")}
                                className="flex items-center justify-center gap-3 rounded-xl border border-slate-600 hover:border-purple-400 hover:bg-purple-500/10 px-7 py-3.5 font-semibold transition"
                            >
                                Explore More
                                <ArrowRight size={19} />
                            </button>

                        </div>

                        <p className="mt-7 text-xs sm:text-sm text-slate-500">
                            Find your favourites. Shop with confidence.
                        </p>

                    </div>

                    {/* Right Image */}
                    <div className="relative">

                        <div className="absolute inset-0 bg-purple-600/20 blur-3xl rounded-full"></div>

                        <div className="relative overflow-hidden rounded-3xl border border-purple-500/20 shadow-2xl shadow-purple-950/40">

                            <img
                                src="/Images/clone_img.png"
                                alt="ShopPeak Collection"
                                className="w-full h-full sm:h-full md:h-full object-contain object-center" />

                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent"></div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default Hero
