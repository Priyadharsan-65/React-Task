import React from 'react'
import { FaFacebook,FaTwitter,FaInstagram } from 'react-icons/fa'

export const Footer = () => {
  return (
   <footer className='bg-gray-900 text-white text-center py-6'>
    <p>copy@2025 MyWebsite All Right Reserved.</p>
    <div  className='flex justify-center mt-4 space-x-4
    '>
       <a href="" className=' hover:text-blue-500'>🔻FaceBook</a> 
       <a href="" className=' hover:text-blue-500'>  Twitter</a> 
       <a href="" className=' hover:text-blue-500'>📷Instagram</a> 
       
    </div>
   </footer>
  )
}

export default Footer