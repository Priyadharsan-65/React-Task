import{
    FaHome,FaInfoCircle,FaServicestack,FaEnvelope

}
 from "react-icons/fa"


 const navLink=[
  {
    name:"Home",
    icons:  <FaHome/>,
    href:"#"
  },

    {
    name:"About",
    icons:    <FaInfoCircle/>,
    href:"#"
  },

    {
    name:"Service",
    icons:   <FaServicestack/>,
    href:"#"
  },

    {
    name:"Contect",
    icons:    <FaEnvelope/>,
    href:"#"
  },

 ]

function Navbar(){
    return(
<nav className="bg-gray-900 w-full max-w-screen-xl ">
  <div className="container mx-auto  w-full  max-w-screen-xl text-white items-center flex justify-between p-4">
    <h1 className="text-3xl font-bold ">
     🚀 Webside
    </h1>
    <ul className="flex space-x-5  cursor-pointer">
      {/* <li>
        <a href="" className="flex gap-2 items-center  hover:text-blue-600">
          <FaHome/>
          Home</a>
      </li>

       <li>
        <a href="" className="flex gap-2 items-center  hover:text-blue-600 ">
        
          <FaInfoCircle/>
          About</a>
      </li>

       <li>
        <a href="" className="flex gap-2 items-center  hover:text-blue-600">
          <FaServicestack/>
          Service</a>
      </li>

       <li>
        <a href="" className="flex gap-2 items-center
        hover:text-blue-600">
          <FaEnvelope/>
          Condect</a>
      </li> */}

{navLink.map((link,index)=>(
     <li key={index}>
        <a href="" className="flex gap-2 items-center  hover:text-blue-600">
          {/* <FaHome/> */}
          {link.icons}
          {link.name}</a>
      </li>

))}
   
    </ul>


  </div>
</nav>
       

    )
}

export default Navbar;