import { faFacebook, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faGlobe } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

export default function Footer() {
    return (
        <>
        <footer>
            <div className='custome-padding py-20 grid md:grid-cols-3 gap-5 text-white bg-slate-700 text-center '>
                <div >
                    <h1 className='uppercase font-bold text-xl'>LOCATION</h1>
                    <p>2215 John Daniel Drive</p>
                    <p className='py-1'>Clark, MO 65243</p>
                </div>
                <div className='flex flex-col items-center gap-3'>
                    <h1 className='uppercase font-bold text-xl mb-2'>AROUND THE WEB</h1>
                    <div className='flex gap-4 cursor-pointer'>
                        <div className='w-8 h-8 rounded-full border flex justify-center items-center'>
                            <FontAwesomeIcon icon={faFacebook} />
                        </div>
                        <div className='w-8 h-8 rounded-full border flex justify-center items-center'>
                            <FontAwesomeIcon icon={faTwitter} />
                        </div>
                        <div className='w-8 h-8 rounded-full border flex justify-center items-center'>
                            <FontAwesomeIcon icon={faLinkedin} />
                        </div>
                        <div className='w-8 h-8 rounded-full border flex justify-center items-center'>
                            <FontAwesomeIcon icon={faGlobe} />
                        </div>
                    </div>
                </div>
                <div className='text-center'>
                    <h1 className='  text-center text-2xl font-bold'>ABOUT FREELANCER</h1>
                    <p>Freelance is a free to use, licensed Tailwind CSS theme created by Route</p>
                </div>
            </div>


            <p className='text-center py-6 bg-slate-800 text-white'>
                Copyright © Your Website 2021</p>
        </footer>
        </>
    )
}
