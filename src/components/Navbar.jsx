import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between bg-indigo-900 text-white py-2">
      <div className="logo">
        <span className="font-bold text-3xl mx-9 my-2">iTask</span>
      </div>
      <ul className="flex items-center gap-8 mx-9">
        <li className="cursor-pointer hover:text-violet-200 transition-all duration-300">
          Home
        </li>
        <li className="cursor-pointer hover:text-violet-200 transition-all duration-300">
          Your Tasks
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
