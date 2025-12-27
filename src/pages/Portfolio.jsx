import poert1 from '../assets/poert1.png'
import poert2 from '../assets/poert2.png'
import poert3 from '../assets/poert3.png'

import React, { useState } from 'react'
import Titel from '../components/Titel'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus } from '@fortawesome/free-solid-svg-icons'

export default function Portfolio() {

    const arr = [poert1, poert2, poert3, poert1, poert2, poert3]
    const [selectedImg, setSelectedImg] = useState(null)

    return (
        <>
            <div className='py-10 '>
                <Titel content="portfolio component" color="slate-600" line="bg-slate-600" />
                <div className='custome-padding  grid md:grid-cols-2 lg:grid-cols-3 gap-8 rounded-xl'>
                    {arr.map((img, index) => (
                        
                    <div className="relative group rounded-xl overflow-hidden " onClick={() => setSelectedImg(img)}>
                        <img src={img} alt="port" className="w-full rounded-xl"  key={index}/>
                        <div
                            className="absolute inset-0 bg-teal-500/70 flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <FontAwesomeIcon icon={faPlus} className="text-white text-[50px]" />
                        </div>
                        </div>
                    
                ))}
                </div>
                {
                selectedImg && (
            <div
                className="fixed inset-0 bg-teal-500/40 flex justify-center items-center z-50"
                onClick={() => setSelectedImg(null)} >
                <div
                className=" p-4 rounded-xl max-w-xl w-full"
                onClick={(e) => e.stopPropagation()}>
                <img src={selectedImg} alt="big" className="w-full rounded-xl" />
                </div>
                </div>
                )}
            </div>
        </>
    )
}
