import { faBars } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { NavLink, Link  } from 'react-router-dom'

export default function Navbar() {

const [isOpen, setIsOpen] =useState(false)

    return (
        <div className='custome-padding py-6 bg-slate-800 '>
            <div className="flex justify-between items-center">
                <Link className="text-3xl text-white font-bold uppercase" to="/" >Start Framework</Link>
                <FontAwesomeIcon icon={faBars} className='md:opacity-0 text-white text-2xl cursor-pointer' onClick={()=>setIsOpen((prev)=>!prev)} />
                <ul className='hidden md:flex gap-10 text-white text-sm font-bold uppercase '>
                    <li><NavLink to="/about" >About</NavLink> </li>
                    <li><NavLink to="/portfolio">Portfolio</NavLink> </li>
                    <li><NavLink to="/contact">Contact</NavLink> </li>
                </ul>
                
            </div>
            {isOpen && 
            <ul className='flex flex-col gap-5 text-white text-sm font-bold uppercase pt-5  md:hidden'>
                    <li><NavLink to="/about" >About</NavLink> </li>
                    <li><NavLink to="/portfolio">Portfolio</NavLink> </li>
                    <li><NavLink to="/contact">Contact</NavLink> </li>
                </ul>}
        </div>
    )
}
