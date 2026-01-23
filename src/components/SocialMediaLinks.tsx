import { FaTwitter, FaLinkedin, FaInstagram, FaFacebook } from 'react-icons/fa';

const socials = [
  { 
    label: 'Twitter', 
    url: '#', 
    icon: <FaTwitter /> 
  },
  { 
    label: 'LinkedIn', 
    url: '#', 
    icon: <FaLinkedin /> 
  },
  { 
    label: 'Instagram', 
    url: '#', 
    icon: <FaInstagram /> 
  },
  { 
    label: 'Facebook', 
    url: '#', 
    icon: <FaFacebook /> 
  },
];

const SocialMediaLinks = () => {
  return (
    <div className="flex justify-center gap-6">
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow us on ${social.label}`}
          className="text-2xl text-white transition-colors duration-300 hover:text-brand-primary"
        >
          {social.icon}
        </a>
      ))}
    </div>
  );
};

export default SocialMediaLinks;