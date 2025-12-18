import React from "react";
import { assets } from "../assets/assets";

const Navbar = ({ setToken }) => {
  return (
    <div className="flex items-center py-4 sticky top-0 bg-gray-50 px-[4%] justify-between">
      <img className="w-36" src={assets.logo} alt="" />
      <button
        onClick={() => setToken("")}
        className="bg-red-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm cursor-pointer active:bg-red-700"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
