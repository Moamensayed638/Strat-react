import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

export default function Titel({content , color , line}) {
  return (
    <div className='flex flex-col justify-center items-center'>
        <h1 className={`text-${color} text-2xl font-bold uppercase `}>{content}</h1>
        <div className='flex gap-4 items-center py-2'>
                <div className={`h-1 w-16 ${line}`}></div>
                <FontAwesomeIcon icon={faStar}className={` text-${color}`} />
                <div className={`h-1 w-16 ${line}`}></div>
            </div>
        </div>
  )
}
