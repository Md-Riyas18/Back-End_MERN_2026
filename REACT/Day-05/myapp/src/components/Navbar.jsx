import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
      <>
     <div className="flex justify-between items-center bg-violet-500 text-white px-10 py-5 shadow-lg">

    
    <div className="text-2xl font-bold tracking-wide">
        Infotech
    </div>

    {/* Navigation Links */}
            <div className="flex items-center gap-10 text-lg font-medium">

                <Link to="/" className="hover:text-yellow-300 transition duration-300">
                    Home
                </Link>

                <Link to="/contact" className="hover:text-yellow-300 transition duration-300">
                    Contact
                </Link>

                <Link to="/about" className="hover:text-yellow-300 transition duration-300">
                    About
                </Link>

            </div>

        </div>
      </>
  )
}

export default Navbar