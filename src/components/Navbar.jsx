import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex flex-row gap-5 text-indigo-600 text-3xl place-content-evenly' >
     <NavLink 
      to="/">
        Home
     </NavLink>

     <NavLink to="/paste">
        Paste
     </NavLink >
    </div>
  )
}

export default Navbar