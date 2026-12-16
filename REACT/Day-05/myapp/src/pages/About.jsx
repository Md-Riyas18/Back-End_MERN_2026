import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {

    const a = useNavigate()
  return (
      <>
          <div className="flex justify-between items-center mt-8 px-6">

    <button
        onClick={() => a(-1)}
        className="bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-900 transition duration-300 shadow-md active:scale-95"
    >
        ← Back
    </button>

    <button
        onClick={() => a("/")}
        className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-900 transition duration-300 shadow-md active:scale-95"
    >
        Next →
    </button>

</div>
        <div className="bg-gray-100 min-h-screen flex flex-col justify-center items-center">

      <h1 className="text-4xl font-bold text-blue-900">
        About Us
      </h1>

      <p className="text-gray-600 text-lg mt-4">
        Infotech provides quality technology education.
      </p>

    </div>
      
      
      </>
  )
}

export default About