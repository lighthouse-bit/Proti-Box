import SocialMediaLinks from './SocialMediaLinks'; // <-- 1. Import the component

const Footer = () => {
  return (
    <footer className="w-full bg-brand-text text-white py-6">
      <div className="container mx-auto text-center flex flex-col items-center">
        {/* 2. Add the SocialMediaLinks component here */}
        <div className="mb-4">
          <SocialMediaLinks />
        </div>
        
        {/* Copyright notice */}
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Proty Box. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;