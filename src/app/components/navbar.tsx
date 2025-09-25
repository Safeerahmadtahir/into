"use client";
import Link from "next/link";
import React from "react";

const Navbar = () => (
  <nav className="flex justify-center items-center py-4 bg-white shadow-md">
    <div className="flex items-center text-indigo-700 font-bold">
      <img src="/meri.jpg" alt="Profile" className="w-20 h-20 rounded-full mr-2" />
      SAFEER AHMAD TAHIR
    </div>
  </nav>
);

export default Navbar;
