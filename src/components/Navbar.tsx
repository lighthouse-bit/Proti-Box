import { NavLink } from "react-router-dom";
import protiBoxLogo from '../assets/proti-box-logo.jpeg'; 
const Navbar = () => {
  const activeLinkStyle = {
    color: '#3B82F6', // Our primary blue
    textDecoration: 'underline',
  };

  return (
    <nav className="w-full bg-brand-text text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        
       
        <NavLink to="/" className="flex items-center transition-transform duration-300 hover:scale-105">
          <img 
            src={protiBoxLogo} 
            alt="Proti Box Logo" 
            className="h-14" 
          />
        </NavLink>

        <ul className="flex space-x-6 text-lg">
          <li>
            <NavLink to="/" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="hover:text-brand-primary transition-colors">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/products" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="hover:text-brand-primary transition-colors">
              Our Products
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="hover:text-brand-primary transition-colors">
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)} className="hover:text-brand-primary transition-colors">
              Contact
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;