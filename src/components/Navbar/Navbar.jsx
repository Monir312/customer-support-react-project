import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="text-[#130B2D] p-4 border-b-2 border-gray-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <span className="text-xl font-semibold">CS一Ticket System</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          <a href="#" className="hover:text-gray-500 transition-colors duration-200 font-medium">Home</a>
          <a href="#" className="hover:text-gray-500 transition-colors duration-200 font-medium">FAQ</a>
          <a href="#" className="hover:text-gray-500 transition-colors duration-200 font-medium">Changelog</a>
          <a href="#" className="hover:text-gray-500 transition-colors duration-200 font-medium">Blog</a>
          <a href="#" className="hover:text-gray-500 transition-colors duration-200 font-medium">Download</a>
          <a href="#" className="hover:text-gray-500 transition-colors duration-200 font-medium">Contact</a>
          <button className="bg-gradient-to-r from-purple-500 to-purple-800 text-white font-bold py-2 px-4 rounded-lg shadow-lg flex items-center justify-center">
            <span className="text-xl mr-2">+</span>
            New Ticket
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden block text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-5 w-5 stroke-current"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path> </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 space-y-4 flex flex-col items-start">
          <a href="#" className="hover:text-gray-500 transition-colors duration-200 font-medium">Home</a>
          <a href="#" className="hover:text-gray-500 transition-colors duration-200 font-medium">FAQ</a>
          <a href="#" className="hover:text-gray-500 transition-colors duration-200 font-medium">Changelog</a>
          <a href="#" className="hover:text-gray-500 transition-colors duration-200 font-medium">Blog</a>
          <a href="#" className="hover:text-gray-500 transition-colors duration-200 font-medium">Download</a>
          <a href="#" className="hover:text-gray-500 transition-colors duration-200 font-medium">Contact</a>
          <button className="w-full bg-gradient-to-r from-purple-500 to-purple-800 text-white font-bold py-2 px-4 rounded-lg shadow-lg flex items-center justify-center">
            <span className="text-xl mr-2">+</span>
            New Ticket
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;