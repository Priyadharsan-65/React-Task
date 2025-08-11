import React from 'react'

export const Header = () => {
  return (
   <header
   className='h-96 bg-cover bg-center flex items-center justify-center  ' 
   style={{
    backgroundImage:"url(https://media.istockphoto.com/id/1488521147/photo/global-network-usa-united-states-of-america-north-america-global-business-flight-routes.jpg?s=612x612&w=0&k=20&c=GUHBDWeC4QNzfvpv1UHFWXMPvd2FZ-7rQD-OfG9zIsY=)"
   }}>
    <h1 className='text-4xl font-bold bg-black/50 p-2 inline mt-10 rounded-lg text-white'>  🚀Welcome to My Website</h1>
   </header>
  )
}

export default Header