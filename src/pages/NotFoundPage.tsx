import { Link } from 'react-router-dom';
import AnimatedPage from '../components/AnimatePage'

const NotFoundPage = () => {
  return (
    <AnimatedPage>
      <div className="flex flex-col items-center justify-center text-center h-full py-20">
        <h1 className="text-8xl font-bold text-brand-primary">404</h1>
        <h2 className="text-3xl font-semibold text-brand-text mt-4 mb-2">Page Not Found</h2>
        <p className="text-lg text-gray-600 mb-8">
          Oops! The page you are looking for does not exist.
        </p>
        <Link to="/">
          <button className="bg-brand-primary text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-brand-text transition-colors duration-300">
            Go Back Home
          </button>
        </Link>
      </div>
    </AnimatedPage>
  );
};

export default NotFoundPage;