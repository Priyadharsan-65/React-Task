import React from 'react'


const tablehead=[
    {
        coloum:"avatar",
        icon:"👤",

    },
       {
        coloum:"Name",
        icon:"📛",

    },
       {
        coloum:"Status",
        icon:"✅",

    },
]

const tabledata=[
    {
        avatar:"👤",
        name:"Aice",
        status:"Active"
    },
        {
        avatar:"👤",
        name:"Bob",
        status:"Inactive"
    },
]


export const TableSection = () => {
  return (
   <div className="container mx-auto p-5">
    <h2 className='text-start text-2xl font-bold mb-3'> 📊User Data</h2>
    <table className=' min-w-full border border-collapse'>
        <thead>
            <tr>
                {
                    tablehead.map((heading)=>(
                        <th key={heading.coloum}
                        className=' bg-gray-400 border border-gray-300 px-4 py-5'>
                            {heading.icon}{heading.coloum}
                        </th>
                       
                    ))
                }
            </tr>
        </thead>
        <tbody>
            {tabledata.map((user,index)=>(
                <tr key={index}>
                    <td className="border border-gray-300 px-4 py-2">
     <img width={50}
     height={50}
     src={user.avatar} alt="" /> 
                    </td>
                    
                    <td className=" border border-gray-300 px-4 py-2">
                        {user.name}
                    </td>
                    <td className= {`border border-gray-300 px-4 py-2
                     ${user.status == "Active"?
                         `text-green-600`:`text-red-700`}`}>
                        {user.status}
                    </td>

                </tr>

                
            ))}

        </tbody>
    </table>
   </div>
  )
}
export default TableSection
