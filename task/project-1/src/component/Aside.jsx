import React from 'react'
import { FaBook, FaReact, FaRocket } from "react-icons/fa"



const links = [
    {
        name: " Vite Documentation",
        icon: <FaBook />,
        href: "#",
    },
    {
        name: " React Guide",
        icon: <FaReact />,
        href: "#",
    },
    {
        name: " Frontend Trends",
        icon: <FaRocket />,
        href: "#",
    },
]
const Aside = () => {
    return (
        <aside className=' bg-gray-200 rounded-lg shadow-md'>
            <h2 className='text-xl font-bold text-start px-3'>Related Links</h2>
            <ul  className='space-y-2 mt-2 px-3'>
          


                {
                    links.map(link => (

                        <li>
                            <a href="{link.hrf}" className='flex items-center
                             text-blue-500 gap-1 hover:underline'>
                                {link.icon}
                                {link.name}
                                </a>
                        </li>


                    ))
                }

            </ul>

        </aside>
    )
}

export default Aside