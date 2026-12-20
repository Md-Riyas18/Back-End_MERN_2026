
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
    return (
        <nav className="bg-blue-900 text-white shadow-lg">

            <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

                {/* Title */}
                <div>
                    <h1 className="text-2xl font-bold tracking-wide">
                        Non-Primitive Rendering
                    </h1>
                    <p className="text-blue-200 text-sm">
                        React Learning Project
                    </p>
                </div>

                {/* Links */}
                <div className="flex gap-3">

                    <Link to="/"
                        className="px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                        Home
                    </Link>

                    <Link to="/arr"
                        className="px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                        Arr
                    </Link>

                    <Link to="/obj"
                        className="px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                        Obj
                    </Link>

                    <Link to="/arrofobj"
                        className="px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                        Arr Of Obj
                    </Link>

                </div>

            </div>
        </nav>
    )
}

export default NavBar


