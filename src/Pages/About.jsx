
import React from 'react'
import { ShoppingBag, Target, Eye, ShieldCheck, Truck, Headphones, Award } from 'lucide-react'

const About = () => {
    return (
        <div className="min-h-screen w-full bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">

            <div className="mx-auto w-full max-w-7xl">

                {/* Hero Section */}
                <section className="rounded-3xl bg-gradient-to-r from-slate-950 via-purple-950 to-slate-950 px-6 py-16 text-center sm:px-12 lg:py-20">

                    <span className="rounded-full bg-purple-500/20 px-4 py-2 text-sm font-semibold text-purple-300">
                        About ShopPeak
                    </span>

                    <h1 className="mt-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                        Your Shopping Journey,
                        <span className="block text-purple-400">Our Priority.</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                        Welcome to ShopPeak, your destination for discovering amazing
                        products. We bring quality, convenience, and a smooth shopping
                        experience together in one place.
                    </p>

                </section>

                {/* About Introduction */}
                <section className="grid grid-cols-1 items-center gap-10 py-16 md:grid-cols-2 lg:gap-16">

                    <div>
                        <span className="text-sm font-bold uppercase tracking-wider text-purple-600">
                            Who We Are
                        </span>

                        <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
                            Making Online Shopping Better
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
                            ShopPeak is an online shopping platform designed to make
                            discovering and purchasing products simple and enjoyable.
                            From electronics to fashion, we bring different categories
                            together to help you find what you need.
                        </p>

                        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                            Our goal is to provide an easy-to-use platform where customers
                            can explore products, compare options, and enjoy a convenient
                            shopping experience.
                        </p>
                    </div>

                    <div className="flex min-h-72 items-center justify-center rounded-3xl bg-purple-100 p-8 sm:min-h-96">
                        <div className="flex h-48 w-48 items-center justify-center rounded-full bg-purple-200 sm:h-64 sm:w-64">
                            <ShoppingBag size={100} className="text-purple-700 sm:h-32 sm:w-32" />
                        </div>
                    </div>

                </section>

                {/* Mission and Vision */}
                <section className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-9">
                        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                            <Target size={28} />
                        </div>

                        <h2 className="text-2xl font-bold text-slate-900">
                            Our Mission
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                            To make online shopping simple, accessible, and enjoyable
                            by bringing a variety of products together on one platform.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-9">
                        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                            <Eye size={28} />
                        </div>

                        <h2 className="text-2xl font-bold text-slate-900">
                            Our Vision
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                            To build a user-friendly shopping destination where customers
                            can discover products easily and shop with confidence.
                        </p>
                    </div>

                </section>

                {/* Why Choose Us */}
                <section className="py-16">

                    <div className="mb-10 text-center">
                        <span className="text-sm font-bold uppercase tracking-wider text-purple-600">
                            Why ShopPeak?
                        </span>

                        <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
                            What Makes Us Different?
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
                            We focus on creating a convenient and enjoyable shopping
                            experience for every customer.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                        {[
                            {
                                icon: ShoppingBag,
                                title: 'Wide Collection',
                                description: 'Explore different products across multiple categories.'
                            },
                            {
                                icon: ShieldCheck,
                                title: 'Easy Shopping',
                                description: 'Enjoy a simple and user-friendly shopping experience.'
                            },
                            {
                                icon: Truck,
                                title: 'Convenience',
                                description: 'Discover and explore products from anywhere.'
                            },
                            {
                                icon: Headphones,
                                title: 'Customer Focus',
                                description: 'We aim to make every shopping journey smooth.'
                            }
                        ].map((item, index) => {
                            const Icon = item.icon

                            return (
                                <div
                                    key={index}
                                    className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                                >
                                    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                                        <Icon size={28} />
                                    </div>

                                    <h3 className="text-lg font-bold text-slate-900">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-slate-500">
                                        {item.description}
                                    </p>
                                </div>
                            )
                        })}

                    </div>
                </section>

                {/* Bottom CTA */}
                <section className="rounded-3xl bg-gradient-to-r from-purple-700 to-purple-950 px-6 py-12 text-center sm:px-12 sm:py-16">

                    <Award size={42} className="mx-auto text-purple-200" />

                    <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
                        Discover More with ShopPeak
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-purple-100 sm:text-base">
                        Explore our collection and find products that match your style
                        and everyday needs.
                    </p>

                </section>

            </div>
        </div>
    )
}

export default About
