
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center bg-blue-800 text-white px-8 py-4 shadow-md">

      
      <div>
        <h1 className="text-2xl font-bold">STUDENT LOGO</h1>
      </div>

     
      <div className="flex items-center gap-8">

        <Link to="/" className="hover:text-yellow-300">
          Home
        </Link>

        <Link to="/students" className="hover:text-yellow-300">
          Students
        </Link>

        <Link to="/about" className="hover:text-yellow-300">
          About
        </Link>

        <Link to="/contact" className="hover:text-yellow-300">
          Contact
        </Link>

      </div>

    </div>
  );
};

export default Navbar;
