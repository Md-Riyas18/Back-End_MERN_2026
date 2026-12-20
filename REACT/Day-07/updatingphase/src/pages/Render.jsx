import React from 'react'
import Arr from '../component/Arr'
import Obj from '../component/Obj'
import ArrofObj from '../component/ArrofObj'
import NavBar from '../nav/NavBar'
import { Route, Routes } from 'react-router-dom'
import Home from '../component/Home'

const Render = () => {
  return (
      <>
      
          <NavBar />
          <Routes>

              <Route path='/' element={<Home/>} />
              <Route path='/arr' element={<Arr/>} /> 
              <Route path='/obj' element={<Obj />} /> 
              <Route path='/arrofobj' element={<ArrofObj />} /> 

          </Routes>
      
      </>
  )
}

export default Render