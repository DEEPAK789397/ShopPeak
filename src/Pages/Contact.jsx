
import React, { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, ChevronDown } from 'lucide-react'

const Contact = () => {

    const [FormData, SetFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    })

    const [Submitted, SetSubmitted] = useState(false)

    const [OpenFAQ, SetOpenFAQ] = useState(null)

    const HandleChange = (e) => {
        const { name, value } = e.target

        SetFormData({
            ...FormData,
            [name]: value
        })
    }

    const HandleSubmit = (e) => {
        e.preventDefault()

        if (!FormData.name || !FormData.email || !FormData.subject || !FormData.message) {
            alert("Please fill all fields")
            return
        }

        SetSubmitted(true)

        SetFormData({
            name: "",
            email: "",
            subject: "",
            message: ""
        })
    }

    const FAQData = [
        {
            question: "How can I place an order?",
            answer: "You can browse our products, select your favourite item, and add it to your cart."
        },
        {
            question: "How can I track my order?",
            answer: "Order tracking can be added once the order management and backend system are implemented."
        },
        {
            question: "Can I cancel my order?",
            answer: "Order cancellation functionality can be provided through your order management system."
        },
        {
            question: "How can I contact customer support?",
            answer: "You can send us a message using the contact form on this page."
        }
    ]

    return (
        <div className="min-h-screen w-full bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">

            <div className="mx-auto w-full max-w-7xl">

                {/* Hero Section */}
                <section className="rounded-3xl bg-gradient-to-r from-slate-950 via-purple-950 to-slate-950 px-6 py-14 text-center sm:px-12 sm:py-20">

                    <span className="rounded-full bg-purple-500/20 px-4 py-2 text-sm font-semibold text-purple-300">
                        Contact ShopPeak
                    </span>

                    <h1 className="mt-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                        Get in Touch With Us
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                        Have a question or need assistance? We are here to help.
                        Feel free to reach out to us.
                    </p>

                </section>


                {/* Contact Information and Form */}
                <section className="grid grid-cols-1 gap-10 py-14 lg:grid-cols-2 lg:gap-14">

                    {/* Contact Information */}
                    <div>

                        <span className="text-sm font-bold uppercase tracking-wider text-purple-600">
                            Contact Information
                        </span>

                        <h2 className="mt-3 text-3xl font-bold text-slate-900">
                            Let's Start a Conversation
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
                            We would love to hear from you. Send us your questions,
                            feedback, or suggestions.
                        </p>


                        <div className="mt-8 flex flex-col gap-5">

                            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                                    <Mail size={23} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-slate-900">Email Us</h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        support@shoppeak.com
                                    </p>
                                </div>
                            </div>


                            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                                    <Phone size={23} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-slate-900">Call Us</h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Contact number coming soon
                                    </p>
                                </div>
                            </div>


                            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                                    <MapPin size={23} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-slate-900">Our Location</h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Online Shopping Platform
                                    </p>
                                </div>
                            </div>


                            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                                    <Clock size={23} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-slate-900">Working Hours</h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Monday - Saturday | 9 AM - 6 PM
                                    </p>
                                </div>
                            </div>

                        </div>

                    </div>


                    {/* Contact Form */}
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">

                        <div className="mb-7">
                            <h2 className="text-2xl font-bold text-slate-900">
                                Send Us a Message
                            </h2>

                            <p className="mt-2 text-sm text-slate-500">
                                Fill out the form below and share your message with us.
                            </p>
                        </div>


                        <form onSubmit={HandleSubmit} className="flex flex-col gap-5">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={FormData.name}
                                    onChange={HandleChange}
                                    placeholder="Enter your name"
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                                />
                            </div>


                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={FormData.email}
                                    onChange={HandleChange}
                                    placeholder="Enter your email"
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                                />
                            </div>


                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    value={FormData.subject}
                                    onChange={HandleChange}
                                    placeholder="Enter subject"
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                                />
                            </div>


                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Message
                                </label>

                                <textarea
                                    name="message"
                                    value={FormData.message}
                                    onChange={HandleChange}
                                    rows="5"
                                    placeholder="Write your message..."
                                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                                />
                            </div>


                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-purple-700 active:scale-95"
                            >
                                Send Message
                                <Send size={18} />
                            </button>


                            {Submitted && (
                                <p className="rounded-xl bg-green-50 p-3 text-center text-sm font-medium text-green-700">
                                    Your message has been submitted successfully!
                                </p>
                            )}

                        </form>

                    </div>

                </section>


                {/* FAQ Section */}
                <section className="py-12">

                    <div className="mb-10 text-center">
                        <span className="text-sm font-bold uppercase tracking-wider text-purple-600">
                            FAQs
                        </span>

                        <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
                            Frequently Asked Questions
                        </h2>

                        <p className="mt-4 text-sm text-slate-500 sm:text-base">
                            Find answers to some common questions about ShopPeak.
                        </p>
                    </div>


                    <div className="mx-auto flex max-w-3xl flex-col gap-4">

                        {FAQData.map((faq, index) => (

                            <div
                                key={index}
                                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                            >

                                <button
                                    onClick={() => SetOpenFAQ(OpenFAQ === index ? null : index)}
                                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-slate-800 transition-all hover:text-purple-700"
                                >
                                    {faq.question}

                                    <ChevronDown
                                        size={20}
                                        className={`shrink-0 transition-transform duration-300 ${OpenFAQ === index ? "rotate-180" : ""}`}
                                    />

                                </button>


                                {OpenFAQ === index && (
                                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-500">
                                        {faq.answer}
                                    </div>
                                )}

                            </div>

                        ))}

                    </div>

                </section>

            </div>

        </div>
    )
}

export default Contact
