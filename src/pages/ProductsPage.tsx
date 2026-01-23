import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatePage'
import ProductImage1 from '../assets/added1.jpeg';
import ProductImage2 from '../assets/fish.jpeg';
import ProductImage3 from '../assets/added2.jpeg';


const productsData = [
  {
    image: ProductImage1,
    title: 'Smart Aqua-Sensor Kit',
    description: 'Monitor water quality, temperature, and pH levels in real-time with our IoT-enabled sensor kit.'
  },
  {
    image: ProductImage2,
    title: 'Automated Feeding System',
    description: 'Boost crop yield with our nutrient-rich liquid fertilizer, sustainably derived from fish waste.'
  },
  {
    image: ProductImage3,
    title: 'Organic Liquid Fertilizer',
    description: 'Boost crop yield with our nutrient-rich liquid fertilizer, sustainably derived from fish waste.'
  },
];

const ProductsPage = () => {
  const listVariants = {
    visible: { transition: { staggerChildren: 0.2 } },
    hidden: {},
  };
  const itemVariants = {
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    hidden: { opacity: 0, y: 50 },
  };

  return (
    <AnimatedPage>
      <div className="bg-brand-background text-brand-text">
        {/* Page Header */}
        <motion.header
          className="bg-white py-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-primary">Our Products</h1>
            <p className="text-lg text-gray-600 mt-2">Innovative solutions for modern sustainable farming.</p>
          </div>
        </motion.header>

        {/* Products Grid */}
        <motion.div 
          className="container mx-auto px-4 py-16"
          variants={listVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productsData.map((product, index) => (
              <motion.div 
                key={index} 
                className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col"
                variants={itemVariants}
              >
                <img src={product.image} alt={product.title} className="w-full h-56 object-cover"/>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-brand-text mb-2">{product.title}</h3>
                  <p className="text-gray-600 mb-4 flex-grow">{product.description}</p>
                  <button className="mt-auto bg-brand-primary text-white font-bold py-2 px-4 rounded-lg self-start hover:bg-brand-secondary transition-colors">
                    Learn More
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatedPage>
  );
};

export default ProductsPage;