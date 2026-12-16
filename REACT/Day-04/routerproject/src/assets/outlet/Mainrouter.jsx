import { Outlet } from "react-router-dom";
import Navbar from '../component/Navbar'

const Mainrouter = () => {
  return (
      <>
      
          <Navbar />
          <Outlet/>
      
      
      </>
  )
}

export default Mainrouter