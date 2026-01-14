import { motion } from 'framer-motion';
import HeroImage from '../assets/hero-image.jpg'; 
import { FaLeaf, FaWater, FaSun } from 'react-icons/fa';
import AnimatedPage from '../components/AnimatePage';
import { Link } from 'react-router-dom';

const HomePage = () => {
  // Animation variants for the container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // Animates children one after the other
      },
    },
  };

  // Animation variants for the children (text elements)
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <AnimatedPage>
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 flex flex-col md:flex-row items-center">
        {/* Left Side: Text Content */}
        <motion.div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
          <motion.h1 
            variants={itemVariants} 
            className="text-4xl md:text-6xl font-bold text-brand-text mb-4"
          >
            Cultivating the Future
          </motion.h1>
          <motion.p 
            variants={itemVariants} 
            className="text-lg text-gray-600 mb-8"
          >
            Proty Box is pioneering the path for sustainable agriculture through innovative technology and community-driven solutions.
          </motion.p>
          <motion.button 
            variants={itemVariants}
            className="bg-brand-primary text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-brand-secondary hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Learn More
          </motion.button>
        </motion.div>

        {/* Right Side: Image */}
        <motion.div 
          className="md:w-1/2"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <img src={HeroImage} alt="Modern Sustainable Farming" className="rounded-lg shadow-2xl" />
        </motion.div>
      </section>
      {/* end of hero section */}

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-brand-text mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Our Core Principles
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Feature 1: Soil Health */}
            <motion.div 
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <FaLeaf className="text-5xl text-brand-primary mb-4" />
              <h3 className="text-2xl font-bold text-brand-text mb-2">Soil Health</h3>
              <p className="text-gray-600">
                We believe healthy soil is the foundation of a healthy planet, focusing on organic matter and biodiversity.
              </p>
            </motion.div>

            {/* Feature 2: Water Conservation */}
            <motion.div 
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <FaWater className="text-5xl text-brand-primary mb-4" />
              <h3 className="text-2xl font-bold text-brand-text mb-2">Water Conservation</h3>
              <p className="text-gray-600">
                Utilizing smart irrigation and water-efficient techniques to preserve our most precious resource.
              </p>
            </motion.div>

            {/* Feature 3: Clean Energy */}
            <motion.div 
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <FaSun className="text-5xl text-brand-primary mb-4" />
              <h3 className="text-2xl font-bold text-brand-text mb-2">Clean Energy</h3>
              <p className="text-gray-600">
                Powering our operations with renewable energy sources to minimize our carbon footprint.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* call to action */}
      <section className="bg-brand-primary">
        <motion.div 
          className="container mx-auto px-4 py-16 text-center text-white"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.0 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Grow a Sustainable Future?
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            Whether you're a farmer, a community leader, or simply passionate about a greener planet, we'd love to connect.
          </p>
          <Link to="/contact">
            <button className="bg-white text-brand-primary font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-brand-background hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Get in Touch
            </button>
          </Link>
        </motion.div>
      </section>
      {/* end of call to actionx` */}

      {/* We can add more sections below this one later */}
    </motion.div>
    </AnimatedPage>
  );
};

export default HomePage;