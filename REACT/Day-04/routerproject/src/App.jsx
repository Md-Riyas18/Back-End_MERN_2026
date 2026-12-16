
import { Routes, Route, Outlet } from "react-router-dom";

import Navbar from "./assets/component/Navbar";

import Home from "./assets/pages/Home";
import Student from "./assets/pages/Student";
import About from "./assets/pages/About";
import Content from "./assets/pages/Content";
import Login from "./assets/pages/Login";
import Mainrouter from "./assets/outlet/Mainrouter";

const App = () => {
  return (
    <div>

      

      <div className="p-5">

        <Routes>

          <Route element={<Mainrouter/>}>

          <Route path="/" element={<Home />} />

          <Route path="/students" element={<Student />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Content />} />

          

        </Route>

        <Route path="/login" element={<Login />} />
        </Routes>

      </div>

    </div>
  );
};

export default App;
