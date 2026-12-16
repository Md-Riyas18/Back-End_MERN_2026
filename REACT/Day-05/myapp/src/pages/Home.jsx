import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const nav =useNavigate()
  return (
      <>
          
            <div className="flex justify-between items-center mt-8 px-6">=

    <button
        onClick={() => nav("/contact")}
        className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-900 transition duration-300 shadow-md active:scale-95"
    >
        Next →
    </button>

</div>
             
      <div className="bg-blue-50 min-h-screen flex flex-col justify-center items-center">

      <h1 className="text-4xl font-bold text-blue-900">
        Welcome to Infotech
      </h1>

      <p className="text-gray-600 text-lg mt-4">
        Learn Technology and Build Your Future.
      </p>

      <button className="bg-blue-900 text-white px-6 py-3 rounded-lg mt-6 hover:bg-blue-700">
        Get Started
      </button>

    </div>
      </>
  )
}

export default Home