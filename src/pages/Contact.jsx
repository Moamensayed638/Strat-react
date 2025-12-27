import React from 'react'
import Titel from '../components/Titel'

export default function Contact() {
    return (
        <div className='py-10'>
            <div>
                <Titel content="conatct section" color="slate-600" line="bg-slate-600" />
            </div>

            <form className="max-w-xl mx-auto space-y-6">

                {/* Name */}
                <div>
                <input
                    type="text"
                    placeholder="userName"
                    className="w-full border-b-2 border-slate-300 focus:border-teal-500 outline-none py-3 px-2 text-slate-700"
                />
                </div>

                {/* Age */}
                <div>
                    <input
                        type="number"
                        placeholder="userAge"
                        min="1"
                        className="w-full border-b-2 border-slate-300 focus:border-teal-500 outline-none py-3 px-2 text-slate-700"
                    />
                    </div>
                {/* Email */}
                <div>
                <input
                    type="email"
                    placeholder="userEmail"
                    className="w-full border-b-2 border-slate-300 focus:border-teal-500 outline-none py-3 px-2 text-slate-700"
                />
                </div>

                {/* password */}
                <div>
                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full border-b-2 border-slate-300 focus:border-teal-500 outline-none py-3 px-2 text-slate-700"
                    />
                    </div>


                {/* Button */}
                <button
                type="submit"
                className="bg-teal-500 text-white px-6 py-3 rounded-lg hover:bg-teal-600 transition"
                >
                Send Message
                </button>

            </form>
        </div>
    )
}
