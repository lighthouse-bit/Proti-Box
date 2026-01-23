import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatePage'
import HeroImage from '../assets/hero-image.jpg';  // <-- Use your image's name
// You can add a founder/team image here as well if you have one
// import FounderImage from '../assets/founder.jpg';


const AboutPage = () => {
  // Animation for elements fading in as they enter the viewport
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
          <h1 className="text-4xl md:text-5xl font-bold text-brand-primary">About Proti-box</h1>
          <p className="text-lg text-gray-600 mt-2">Our journey, our mission, and our commitment to a sustainable future.</p>
        </div>
      </motion.header>

      {/* Our Mission Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left Side: Image */}
          <motion.div className="md:w-1/2" {...fadeInAnimation}>
            <img src={HeroImage} alt="Our Mission" className="rounded-lg shadow-xl w-full" />
          </motion.div>
          {/* Right Side: Text */}
          <motion.div className="md:w-1/2" {...fadeInAnimation} transition={{ duration: 0.7, delay: 0.2 }}>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg mb-4">
              Our mission is to empower fish farmers with smart, affordable, and sustainable technology that improves productivity, reduces losses, protects aquatic ecosystems and yield quality liquid fertilizer for farmers.
            </p>
            <p className="text-lg">
              Through education, innovative tools, and a network of passionate individuals, we are sowing the seeds for a healthier planet and a more resilient food system for generations to come.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="bg-white py-16">
        <motion.div className="container mx-auto px-4 max-w-4xl text-center" {...fadeInAnimation}>
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <div className="text-left space-y-4 text-lg text-gray-700">
            <p>
              Proty Box was born from a simple observation: the methods we use to grow our food are at a critical crossroads. Faced with climate change, resource depletion, and a growing global population, we knew that the old ways were no longer enough. We saw an opportunity not just to build a business, but to start a movement.
            </p>
            <p>
              Our journey began in a small garage, tinkering with hydroponic systems and soil sensors. It was fueled by countless hours of research and a powerful belief that technology could unlock a new era of farming—one that is kinder to the earth and more productive for its people. Today, Proty Box has grown, but our core passion remains the same: to cultivate a better future, one plant at a time.
              What Makes Us Different

              Locally relevant solutions designed for African farmers

              Integration of IoT, AI, and renewable energy concepts

              Strong focus on community impact and scalability

              Quality liquid fertilizers for farmers
            </p>
          </div>
        </motion.div>
      </section>

      {/* Our Team Section - Add this if you have a team/founder image */}
      {/* 
      <section className="container mx-auto px-4 py-16 text-center">
        <motion.div {...fadeInAnimation}>
          <h2 className="text-3xl font-bold mb-8">Meet the Founder</h2>
          <div className="inline-block">
            <img src={FounderImage} alt="Founder" className="rounded-full w-40 h-40 mx-auto mb-4 shadow-lg" />
            <h3 className="text-2xl font-bold">Your Name</h3>
            <p className="text-brand-primary">Founder & CEO</p>
          </div>
        </motion.div>
      </section>
      */}

    </div>
    </AnimatedPage>
  );
};

export default AboutPage;