import React from 'react'

const Artical = () => {
  return (
    <article className='mx-auto p-6'>
        <h2 className='text-2xl font-bold text-start'> 📰 Latest News</h2>
        <div className='flex items-center  shadow-lg bg-white p-4 ml-4'>
            <img className='w-96 rounded-lg' src="https://cdn.pixabay.com/photo/2016/02/01/00/56/news-1172463_640.jpg" alt="" />
            <div>
                <h3 className='p-3 text-xl font-semibold'> 🚀 Vite is Revolutionizing Frontend</h3>
                <p className='p-3 text-gray-600'>Viste is not next-gen frontend tool that developer that development</p>
            </div>
        </div>
    </article>
  )
}

export default Artical