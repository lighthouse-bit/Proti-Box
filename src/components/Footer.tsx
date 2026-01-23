import SocialMediaLinks from './SocialMediaLinks';
import { Link } from 'react-router-dom'; // <-- 1. Import Link

const Footer = () => {
  return (
    <footer className="w-full bg-brand-text text-white py-8">
      <div className="container mx-auto text-center flex flex-col items-center">
        
        {/* 2. Add navigation links */}
        <div className="flex justify-center gap-4 md:gap-8 mb-6 text-gray-300">
          <Link to="/" className="hover:text-brand-primary transition-colors">Home</Link>
          <Link to="/products" className="hover:text-brand-primary transition-colors">Our Products</Link>
          <Link to="/about" className="hover:text-brand-primary transition-colors">About Us</Link>
          <Link to="/contact" className="hover:text-brand-primary transition-colors">Contact</Link>
        </div>

        <div className="mb-6">
          <SocialMediaLinks />
        </div>
        
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Proty Box. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;