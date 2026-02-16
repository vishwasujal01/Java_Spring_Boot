import React from "react";
import { useNavigate } from "react-router-dom";
const Navbar = () => {

    const navigate = useNavigate();

  return (
    <nav className=" flex flex-row bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 shadow-lg">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo / Title */}
        <h1 className="text-2xl font-extrabold text-white tracking-wide cursor-pointer hover:text-yellow-300 transition-colors duration-300">
          FullStack Application
        </h1>

        {/* Add User Button */}
        <button onClick={() => navigate('/add')} className="bg-white text-pink-600 font-semibold px-5 py-2 rounded-full shadow-lg hover:shadow-xl hover:bg-yellow-400 hover:text-white transition duration-300">
          Add User
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
