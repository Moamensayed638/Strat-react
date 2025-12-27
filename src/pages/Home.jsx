import avataaars from '../assets/avataaars.svg'
import React from 'react'
import Titel from '../components/Titel'

export default function Home() {
    return (
        <div className='flex flex-col justify-center items-center bg-teal-500 py-10'>
            <div className='w-[200px] py-2'>
            <img className='w-full' src={avataaars} alt="Avatar" />
            </div>
            <Titel content="start Framework" color="white" line="bg-white" />
            <p className='text-white font-light'>Graphic Artist - Web Designer - Illustrator</p>
        </div>
    )
}
