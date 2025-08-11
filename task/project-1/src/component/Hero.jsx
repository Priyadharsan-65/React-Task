import React from 'react'

const Hero = () => {
  return (
    <section className='bg-gray-100 text-center py-16'>
     
        <img  className='w-96 mx-auto  rounded-r-lg shadow-lg'
        src=" https://d3njjcbhbojbot.cloudfront.net/api/utilities/v1/imageproxy/https://images.ctfassets.net/wp1lcwdav1p1/6GqubkOtzZEmkZHLHf7gs4/eda534603f58482634b02dd53d1ff8bc/GettyImages-1209452765.jpg?w=1500&h=680&q=60&fit=fill&f=faces&fm=jpg&fl=progressive&auto=format%2Ccompress&dpr=1&w=1000" alt="" />
        <h2 className='text-3xl font-bold mt-5 '> 🎨Buld Amazing ULs with React&Vite</h2>
        <p className='mt-3 text-gray-400'>Fast,lightweight, and modern frontend Development</p>
        <button className='bg-blue-500 text-white p-2 rounded-md mt-4 hover:bg-blue-700  transition'>   🚀Get Started</button>
    </section>
  )
}

export default Hero