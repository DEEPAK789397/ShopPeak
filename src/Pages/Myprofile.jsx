
import React, { useState } from 'react'

const MyProfile = () => {

    const [isEditing, setIsEditing] = useState(false)

    const [profile, setProfile] = useState({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: ""
    })

    const [savedProfile, setSavedProfile] = useState(profile)

    // Handle input changes
    const HandleChange = (e) => {
        const { name, value } = e.target

        setProfile((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    // Save profile information
    const HandleSave = (e) => {
        e.preventDefault()

        setSavedProfile({ ...profile })
        setIsEditing(false)
    }

    // Cancel editing and restore saved data
    const HandleCancel = () => {
        setProfile({ ...savedProfile })
        setIsEditing(false)
    }

    return (
        <div className='min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8'>

            <div className='mx-auto max-w-5xl'>

                {/* Page Header */}
                <div className='mb-8 flex flex-wrap items-center justify-between gap-4'>

                    <div>
                        <h1 className='text-3xl font-bold text-slate-900'>
                            My Profile
                        </h1>

                        <p className='mt-2 text-slate-500'>
                            Manage your personal information and delivery address.
                        </p>
                    </div>

                    {!isEditing && (
                        <button
                            type='button'
                            onClick={() => setIsEditing(true)}
                            className='rounded-lg bg-purple-700 px-5 py-3 font-semibold text-white transition hover:bg-purple-800'
                        >
                            Edit Profile
                        </button>
                    )}

                </div>

                <form onSubmit={HandleSave}>

                    {/* Personal Information */}
                    <div className='mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>

                        <h2 className='mb-6 text-xl font-bold text-slate-800'>
                            Personal Information
                        </h2>

                        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>

                            {/* Full Name */}
                            <div>
                                <label className='mb-2 block font-medium text-slate-700'>
                                    Full Name
                                </label>

                                <input
                                    type='text'
                                    name='fullName'
                                    value={profile.fullName}
                                    onChange={HandleChange}
                                    disabled={!isEditing}
                                    placeholder='Enter your full name'
                                    className='w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-purple-600 disabled:bg-slate-100'
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className='mb-2 block font-medium text-slate-700'>
                                    Email Address
                                </label>

                                <input
                                    type='email'
                                    name='email'
                                    value={profile.email}
                                    onChange={HandleChange}
                                    disabled={!isEditing}
                                    placeholder='Enter your email'
                                    className='w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-purple-600 disabled:bg-slate-100'
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className='mb-2 block font-medium text-slate-700'>
                                    Phone Number
                                </label>

                                <input
                                    type='tel'
                                    name='phone'
                                    value={profile.phone}
                                    onChange={HandleChange}
                                    disabled={!isEditing}
                                    placeholder='Enter your phone number'
                                    className='w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-purple-600 disabled:bg-slate-100'
                                />
                            </div>

                        </div>

                    </div>

                    {/* Delivery Address */}
                    <div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>

                        <h2 className='mb-6 text-xl font-bold text-slate-800'>
                            Delivery Address
                        </h2>

                        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>

                            {/* Address */}
                            <div className='sm:col-span-2'>
                                <label className='mb-2 block font-medium text-slate-700'>
                                    Street Address
                                </label>

                                <input
                                    type='text'
                                    name='address'
                                    value={profile.address}
                                    onChange={HandleChange}
                                    disabled={!isEditing}
                                    placeholder='Enter your street address'
                                    className='w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-purple-600 disabled:bg-slate-100'
                                />
                            </div>

                            {/* City */}
                            <div>
                                <label className='mb-2 block font-medium text-slate-700'>
                                    City
                                </label>

                                <input
                                    type='text'
                                    name='city'
                                    value={profile.city}
                                    onChange={HandleChange}
                                    disabled={!isEditing}
                                    placeholder='Enter your city'
                                    className='w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-purple-600 disabled:bg-slate-100'
                                />
                            </div>

                            {/* State */}
                            <div>
                                <label className='mb-2 block font-medium text-slate-700'>
                                    State
                                </label>

                                <input
                                    type='text'
                                    name='state'
                                    value={profile.state}
                                    onChange={HandleChange}
                                    disabled={!isEditing}
                                    placeholder='Enter your state'
                                    className='w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-purple-600 disabled:bg-slate-100'
                                />
                            </div>

                            {/* PIN Code */}
                            <div>
                                <label className='mb-2 block font-medium text-slate-700'>
                                    PIN Code
                                </label>

                                <input
                                    type='text'
                                    name='pincode'
                                    value={profile.pincode}
                                    onChange={HandleChange}
                                    disabled={!isEditing}
                                    placeholder='Enter your PIN code'
                                    className='w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-purple-600 disabled:bg-slate-100'
                                />
                            </div>

                        </div>

                    </div>

                    {/* Save and Cancel Buttons */}
                    {isEditing && (
                        <div className='mt-6 flex flex-wrap justify-end gap-3'>

                            <button
                                type='button'
                                onClick={HandleCancel}
                                className='rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-100'
                            >
                                Cancel
                            </button>

                            <button
                                type='submit'
                                className='rounded-lg bg-purple-700 px-6 py-3 font-semibold text-white hover:bg-purple-800'
                            >
                                Save Changes
                            </button>

                        </div>
                    )}

                </form>

            </div>

        </div>
    )
}

export default MyProfile
