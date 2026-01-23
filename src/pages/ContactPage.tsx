import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatePage'
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const ContactPage = () => {
  // State for form inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(''); // For submission feedback

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault(); // Prevent default form submission (page reload)

    // --- Form Submission Logic ---
    // In a real application, you would send this data to a backend server
    // or a serverless function (e.g., using Netlify Forms, EmailJS, Formspree).
    
    console.log('Form Submitted:', { name, email, message });
    
    // Simulate a successful submission
    setStatus('Thank you for your message! We will get back to you shortly.');
    
    // Clear the form
    setName('');
    setEmail('');
    setMessage('');

    // Optional: Hide the status message after a few seconds
    setTimeout(() => setStatus(''), 5000);
  };

  // Reusable animation variant
  const fadeInAnimation = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7 }
  };

  return (
    <AnimatedPage>
    <div className="bg-brand-background text-brand-text">
      {/* Page Header */}
      <motion.header
        className="bg-white py-12 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-brand-primary">Contact Us</h1>
          <p className="text-lg text-gray-600 mt-2">We’d love to hear from you — whether you’re a fish farmer, investor, partner, or supporter.</p>
        </div>
      </motion.header>

      {/* Main Content: Contact Info + Form */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Left Side: Contact Info */}
          <motion.div className="md:w-1/3" {...fadeInAnimation}>
            <h2 className="text-2xl font-bold mb-6">Get in Touch Directly</h2>
            <div className="space-y-4">
              <a href="mailto:info@protybox.com" className="flex items-center group">
                <FaEnvelope className="text-xl text-brand-primary mr-3" />
                <span className="group-hover:text-brand-primary transition-colors">info@protybox.com</span>
              </a>
              <a href="tel:+1234567890" className="flex items-center group">
                <FaPhone className="text-xl text-brand-primary mr-3" />
                <span className="group-hover:text-brand-primary transition-colors"> +234 8164180350</span>
              </a>
              <div className="flex items-start">
                <FaMapMarkerAlt className="text-xl text-brand-primary mr-3 mt-1" />
                <span>Park view Avenue, Eco City, Plateau State <br />Nigeria</span>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div className="md:w-2/3" {...fadeInAnimation} transition={{ delay: 0.2 }}>
            <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required 
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-primary focus:border-brand-primary"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-primary focus:border-brand-primary"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea 
                  id="message" 
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-primary focus:border-brand-primary"
                ></textarea>
              </div>
              <div>
                <button type="submit" className="bg-brand-primary text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-brand-text transition-colors duration-300">
                  Send Message
                </button>
              </div>
            </form>
            {status && (
              <motion.div 
                className="mt-4 p-4 rounded-md bg-green-100 text-green-800"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {status}
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
    </AnimatedPage>
  );
};

export default ContactPage;