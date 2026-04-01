import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { trackPageVisit, trackPageLeave } from '../utils/trackUser';

const featuredProducts = [
  { id: 'e1', name: 'Apple MacBook Pro', price: '$1299', image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg' },
  { id: 'e2', name: 'Samsung Galaxy S23', price: '$799', image: 'https://images.pexels.com/photos/4042807/pexels-photo-4042807.jpeg' },
  { id: 'h1', name: 'LG Refrigerator', price: '$499', image: 'https://images.pexels.com/photos/373538/pexels-photo-373538.jpeg' },
  { id: 'h2', name: 'Bosch Washing Machine', price: '$699', image: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg' },
];

const Home = () => {
  useEffect(() => {
    trackPageVisit('Home');
    return () => trackPageLeave('Home');
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-400 via-pink-300 to-yellow-200">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center py-20">
        <h1 className="text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
          Welcome to Electronics Store
        </h1>
        <p className="text-white text-lg mb-6 drop-shadow-md">
          Discover the latest electronics and home appliances
        </p>
        <div className="flex gap-4 flex-wrap">
          <Link
            to="/category/electronics"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transform hover:-translate-y-1 transition-all"
          >
            Electronics
          </Link>
          <Link
            to="/category/home-appliances"
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transform hover:-translate-y-1 transition-all"
          >
            Home Appliances
          </Link>
        </div>
      </div>

      {/* Featured Products */}
      <div className="flex-1 p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <Link
              to={`/product/${product.id}`}
              key={product.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all"
            >
              <img
                src={`${product.image}?auto=compress&cs=tinysrgb&w=500`}
                alt={product.name}
                className="rounded-t-xl w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-800">{product.name}</h3>
                <p className="text-gray-600 mt-2">{product.price}</p>
                <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition font-semibold">
                  View Product
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-gray-700 py-6">
        &copy; {new Date().getFullYear()} Electronics Store. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;