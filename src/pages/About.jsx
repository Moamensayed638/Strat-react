
import React from 'react'
import Titel from '../components/Titel'

export default function About() {
  return (
    <>
        <div className='flex flex-col justify-center items-center bg-teal-500 py-10'>
        <Titel content="about component" color="white" line="bg-white"/>

        <div className='w-2/3 text-white grid md:grid-cols-2 gap-4 py-4'>
            <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
        </div>

        </div>
    </>
  )
}
