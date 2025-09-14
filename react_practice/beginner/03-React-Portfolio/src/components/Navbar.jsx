import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa'; // Using a popular icon library

const Navbar = () => {
  // useState hook to manage the mobile menu's open/closed state
  const [isOpen, setIsOpen] = useState(false);

  // Function to toggle the state
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className='fixed w-full h-[80px] flex justify-between items-center px-4 bg-[#0a192f] text-gray-300 z-10'>
      <div>
        <h1 className='text-2xl font-bold text-[#64ffda]'>YourName.dev</h1>
      </div>

      {/* Desktop Menu */}
      <ul className='hidden md:flex'>
        <li className='px-4 cursor-pointer hover:text-white'>Home</li>
        <li className='px-4 cursor-pointer hover:text-white'>About</li>
        <li className='px-4 cursor-pointer hover:text-white'>Projects</li>
        <li className='px-4 cursor-pointer hover:text-white'>Contact</li>
      </ul>

      {/* Hamburger Icon */}
      <div onClick={toggleMenu} className='md:hidden z-10 cursor-pointer'>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Mobile Menu */}
      <ul
        className={
          isOpen
            ? 'absolute top-0 left-0 w-full h-screen bg-[#0a192f] flex flex-col justify-center items-center'
            : 'hidden'
        }
      >
        <li className='py-6 text-4xl'>Home</li>
        <li className='py-6 text-4xl'>About</li>
        <li className='py-6 text-4xl'>Projects</li>
        <li className='py-6 text-4xl'>Contact</li>
      </ul>
    </div>
  );
};

export default Navbar;
