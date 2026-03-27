// Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center shadow-md">
      {/* Left side: Logo */}
      <div className="flex items-center space-x-4">
        <div className="text-3xl font-sans text-purple-400">ExpenseTracker</div>
        <ul className="hidden md:flex space-x-6">
          <Link to="/dashboard">
          <li className="hover:text-purple-400 cursor-pointer">Dashboard</li>
          </Link>
          <li className="hover:text-purple-400 cursor-pointer">Analysis</li>
          <li className="hover:text-purple-400 cursor-pointer">Goals</li>
          <li className="hover:text-purple-400 cursor-pointer">Calendar</li>
        </ul>
      </div>

      <div>
        <Link to="/">
        <button className="hover:text-purple-400 cursor-pointer">Logout</button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;