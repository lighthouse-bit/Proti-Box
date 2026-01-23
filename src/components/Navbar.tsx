import { useState, useEffect } from 'react';
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa'; 
import protiBoxLogo from '../assets/proti-box-logo.jpeg';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // To close menu on navigation

  // Style for the active link
  const activeLinkStyle = {
    color: '#3B82F6', // Our primary blue
    fontWeight: 'bold',
  };

  // Close the mobile menu whenever the location changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

    // Framer Motion variants for the mobile menu animation
  const menuVariants = {
    hidden: { x: '100%' },
    visible: { x: 0, transition: { type: 'tween', duration: 0.3 } },
    exit: { x: '100%', transition: { type: 'tween', duration: 0.3 } },
  } as const; 
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Our Products", path: "/products" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="w-full bg-brand-text text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* Logo */}
        <NavLink to="/" className="flex items-center">
          <img src={protiBoxLogo} alt="Proti Box Logo" className="h-10" />
        </NavLink>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-6 text-lg">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink 
                to={link.path} 
                style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} 
                className="hover:text-brand-primary transition-colors"
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            <FaBars className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden fixed top-0 left-0 w-full h-screen bg-brand-text p-8"
          >
            <div className="flex justify-end mb-8">
              <button onClick={() => setIsOpen(false)} aria-label="Close menu">
                <FaTimes className="text-3xl" />
              </button>
            </div>
            <ul className="flex flex-col items-center space-y-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className="text-3xl font-light"
                    style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;