import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroImage from '../assets/hero-image.jpg';
import AnimatedPage from '../components/AnimatePage'

// --- NEW IMPORTS ---
import { 
  FaLeaf, FaWater, FaSun, FaSeedling, FaFish, 
  FaShieldAlt, FaGlobeAfrica, FaTint, FaQuoteLeft 
} from 'react-icons/fa';

const HomePage = () => {
  // Animation for the Hero Section
  const heroContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };
  const heroItemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  };

  // --- NEW: Data for the Impact Section ---
  const impactPoints = [
    { icon: <FaSeedling />, text: "Supports sustainable food production" },
    { icon: <FaFish />, text: "Empowers small-scale and commercial fish farmers" },
    { icon: <FaShieldAlt />, text: "Reduces environmental pollution" },
    { icon: <FaGlobeAfrica />, text: "Contributes to climate-smart agriculture in Africa" },
    { icon: <FaTint />, text: "Delivers quality liquid fertilizer for smallholder farmers" },
  ];
  
  // --- NEW: Animation for the Impact List ---
  const impactListVariants = {
    visible: { transition: { staggerChildren: 0.2 } },
    hidden: {},
  };
  const impactItemVariants = {
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    hidden: { opacity: 0, x: -50 },
  };


  return (
    <AnimatedPage>
      <div>
        {/* Hero Section */}
        <motion.section
          className="container mx-auto px-4 py-16 flex flex-col md:flex-row items-center"
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* ... Hero content (no changes) ... */}
          <motion.div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
            <motion.h1 variants={heroItemVariants} className="text-4xl md:text-6xl font-bold text-brand-text mb-4">Smart, Sustainable Aquaculture for the Future</motion.h1>
            <motion.p variants={heroItemVariants} className="text-lg text-gray-600 mb-8">Revolutionizing fish farming with AI-powered monitoring, eco-friendly design, and data-driven solutions that increase yield and protect the environment.
            </motion.p>
            <motion.button variants={heroItemVariants} className="bg-brand-primary text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-brand-secondary hover:shadow-xl transition-all duration-300 transform hover:scale-105">Learn More</motion.button>
          </motion.div>
          <motion.div className="md:w-1/2" initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}>
            <img src={HeroImage} alt="Modern Sustainable Farming" className="rounded-lg shadow-2xl" />
          </motion.div>
        </motion.section>

        {/* Features Section (Our Core Principles) */}
        <section className="py-20 bg-white">
          {/* ... Features content (no changes) ... */}
          <div className="container mx-auto px-4 text-center">
            <motion.h2 className="text-3xl md:text-4xl font-bold text-brand-text mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.6 }}>Our Core Principles</motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <motion.div className="flex flex-col items-center" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}><FaLeaf className="text-5xl text-brand-primary mb-4" /><h3 className="text-2xl font-bold text-brand-text mb-2">Eco-Friendly Design</h3><p className="text-gray-600">Low water waste, energy-efficient systems</p></motion.div>
              <motion.div className="flex flex-col items-center" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }}><FaWater className="text-5xl text-brand-primary mb-4" /><h3 className="text-2xl font-bold text-brand-text mb-2">Real-Time Monitoring</h3><p className="text-gray-600">Track water quality anytime, anywhere</p></motion.div>
              <motion.div className="flex flex-col items-center" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.6 }}><FaSun className="text-5xl text-brand-primary mb-4" /><h3 className="text-2xl font-bold text-brand-text mb-2">AI-Powered Insights</h3><p className="text-gray-600">Predict risks before they become losses</p></motion.div>
              <motion.div className="flex flex-col items-center" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.6 }}><FaSun className="text-5xl text-brand-primary mb-4" /><h3 className="text-2xl font-bold text-brand-text mb-2">Mobile App Integration</h3><p className="text-gray-600"> Simple dashboard for farmers</p></motion.div>
            </div>
          </div>
        </section>

        {/* ========================================= */}
        {/* ===== NEW: Impact Section starts here ===== */}
        {/* ========================================= */}
        <section className="py-20 bg-brand-background">
          <div className="container mx-auto px-4 text-center">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-brand-text mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              Why ProtiBox Matters
            </motion.h2>
            <motion.ul 
              className="max-w-2xl mx-auto space-y-6 text-left"
              variants={impactListVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {impactPoints.map((point, index) => (
                <motion.li key={index} className="flex items-center text-lg" variants={impactItemVariants}>
                  <span className="text-2xl text-brand-primary mr-4">{point.icon}</span>
                  <span className="text-brand-text">{point.text}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </section>

        {/* ========================================================== */}
        {/* ===== NEW: Vision Statement Section starts here ===== */}
        {/* ========================================================== */}
        <section className="py-20 bg-white">
          <motion.div 
            className="container mx-auto px-4 max-w-4xl text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <FaQuoteLeft className="text-6xl text-gray-200 mx-auto mb-4" />
            <p className="text-2xl md:text-3xl italic text-brand-text leading-relaxed">
              “ProtiBox is designed to make fish farming smarter, more profitable, and environmentally responsible.”
            </p>
          </motion.div>
        </section>

        {/* Call-to-Action Section */}
        <section className="bg-brand-primary">
          {/* ... CTA content (no changes) ... */}
          <motion.div className="container mx-auto px-4 py-16 text-center text-white" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 1.0 }} >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Grow a Sustainable Future?</h2>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">Whether you're a farmer, a community leader, or simply passionate about a greener planet, we'd love to connect.</p>
            <Link to="/contact"><button className="bg-white text-brand-primary font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-brand-background hover:shadow-xl transition-all duration-300 transform hover:scale-105">Get in Touch</button></Link>
          </motion.div>
        </section>
      </div>
    </AnimatedPage>
  );
};

export default HomePage;