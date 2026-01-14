const Footer = () => {
  return (
    <footer className="w-full bg-brand-text text-white py-4">
      <div className="container mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} Proty Box. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;