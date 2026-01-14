import { NavLink } from "react-router-dom";

const Navbar = () => {
  const activeLinkStyle = {
    color: '#5EAD61', // Our brand-primary color
    textDecoration: 'underline',
  };

  return (
    <nav className="w-full bg-brand-text text-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-bold text-brand-primary">
          Proty Box
        </NavLink>
        <ul className="flex space-x-6 text-lg">
          <li>
            <NavLink to="/" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}>
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}>
              Contact
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;