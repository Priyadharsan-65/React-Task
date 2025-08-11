import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from"./component/Navber"
import Header from"./component/Header"
import Hero from"./component/Hero"
import Artical from "./component/Artical"
import TableSection from './component/TableSection'
import Aside from "./component/Aside"
import Footer from "./component/Footer"
function App() {
  const [count, setCount] = useState(0)

  return (
<>
<Navbar/>
<Header/>
<Hero/>
<div className='container flex flex-col md:flex-row mx-auto p-6'>
  <main className='flex-1'>
     <Artical/>
<TableSection/>
  </main>
<Aside/>
</div>
<Footer/>
</>
  )
}

export default App
