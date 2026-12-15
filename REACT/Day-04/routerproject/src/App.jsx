
import { Routes, Route } from "react-router-dom";

import Navbar from "./assets/component/Navbar";

import Home from "./assets/pages/Home";
import Student from "./assets/pages/Student";
import About from "./assets/pages/About";
import Content from "./assets/pages/Content";

const App = () => {
  return (
    <div>

      <Navbar />

      <div className="p-5">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/students" element={<Student />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Content />} />

        </Routes>

      </div>

    </div>
  );
};

export default App;
