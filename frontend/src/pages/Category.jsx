import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { trackPageVisit, trackPageLeave, trackProductView } from '../utils/trackUser';

// Real product images from stock photo sources (free)
const productsData = {
  electronics: [
    { id: 'e1', name: 'Apple MacBook Pro 16"', price: '$2399', image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg', description: '16-inch laptop with M1 Pro chip' },
    { id: 'e2', name: 'Samsung Galaxy S23 Ultra', price: '$1199', image: 'https://images.pexels.com/photos/4042807/pexels-photo-4042807.jpeg', description: 'Flagship smartphone with dynamic AMOLED' },
    { id: 'e3', name: 'Sony WH-1000XM5 Headphones', price: '$349', image: 'https://images.pexels.com/photos/3394652/pexels-photo-3394652.jpeg', description: 'Noise cancelling wireless headphones' },
    { id: 'e4', name: 'Apple iPad Pro', price: '$999', image: 'https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg', description: 'Powerful tablet with Liquid Retina display' },
    { id: 'e5', name: 'Canon EOS R5 Camera', price: '$3899', image: 'https://images.pexels.com/photos/51383/camera-lens-dslr-equipment-photography-51383.jpeg', description: 'Full frame mirrorless camera' },
    { id: 'e6', name: 'Dell XPS 13 Laptop', price: '$1099', image: 'https://images.pexels.com/photos/586299/pexels-photo-586299.jpeg', description: 'Compact and sleek ultrabook' },
    { id: 'e7', name: 'Samsung QLED 65" TV', price: '$1499', image: 'https://images.pexels.com/photos/1579615/pexels-photo-1579615.jpeg', description: '4K smart QLED television' },
    { id: 'e8', name: 'Apple AirPods Pro 2', price: '$249', image: 'https://images.pexels.com/photos/7156880/pexels-photo-7156880.jpeg', description: 'Latest wireless earbuds with ANC' },
    { id: 'e9', name: 'Fitbit Versa 4', price: '$229', image: 'https://images.pexels.com/photos/277406/pexels-photo-277406.jpeg', description: 'Smart fitness smartwatch' },
    { id: 'e10', name: 'Logitech G502 Mouse', price: '$79', image: 'https://images.pexels.com/photos/4804257/pexels-photo-4804257.jpeg', description: 'Gaming mouse with programmable buttons' }
  ],
  'home-appliances': [
    { id: 'h1', name: 'LG Smart Refrigerator', price: '$1199', image: 'https://images.pexels.com/photos/373538/pexels-photo-373538.jpeg', description: 'Spacious smart fridge with freezer' },
    { id: 'h2', name: 'Bosch Front Load Washer', price: '$899', image: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg', description: 'Efficient front‑load washing machine' },
    { id: 'h3', name: 'Dyson V15 Vacuum', price: '$699', image: 'https://images.pexels.com/photos/6868160/pexels-photo-6868160.jpeg', description: 'Powerful cordless stick vacuum' },
    { id: 'h4', name: 'Philips Air Fryer XXL', price: '$229', image: 'https://images.pexels.com/photos/341523/pexels-photo-341523.jpeg', description: 'Large air fryer for healthy cooking' },
    { id: 'h5', name: 'Samsung Microwave Oven', price: '$299', image: 'https://images.pexels.com/photos/796602/pexels-photo-796602.jpeg', description: 'Convection microwave with grill' },
    { id: 'h6', name: 'iRobot Roomba i7+', price: '$799', image: 'https://images.pexels.com/photos/977949/pexels-photo-977949.jpeg', description: 'Automated smart robot vacuum' },
    { id: 'h7', name: 'LG Dishwasher', price: '$749', image: 'https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg', description: 'Efficient and quiet dishwasher' },
    { id: 'h8', name: 'Black+Decker Toaster', price: '$49', image: 'https://images.pexels.com/photos/215960/pexels-photo-215960.jpeg', description: '2‑slice breakfast toaster' },
    { id: 'h9', name: 'Blue Star 1.5 Ton AC', price: '$599', image: 'https://images.pexels.com/photos/386004/pexels-photo-386004.jpeg', description: 'Split AC with fast cooling' },
    { id: 'h10', name: 'Panasonic Mixer Grinder', price: '$129', image: 'https://images.pexels.com/photos/628934/pexels-photo-628934.jpeg', description: '3‑in‑1 kitchen mixer grinder' }
  ]
};

const Category = () => {
  const { category } = useParams();
  const products = productsData[category] || [];

  useEffect(() => {
    trackPageVisit(`Category-${category}`);
    return () => trackPageLeave(`Category-${category}`);
  }, [category]);

  const handleView = (productId) => trackProductView(productId);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-4xl font-bold mb-6 text-gray-900">
        {category.replace('-', ' ').toUpperCase()}
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <Link
            to={`/product/${p.id}`}
            key={p.id}
            onClick={() => handleView(p.id)}
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
          >
            <img
              src={`${p.image}?auto=compress&cs=tinysrgb&w=500`} 
              alt={p.name}
              className="rounded-t-xl w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="font-semibold text-lg text-gray-800">{p.name}</h2>
              <p className="text-gray-600 mt-1">{p.description}</p>
              <p className="text-blue-600 font-bold mt-2">{p.price}</p>
              <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition font-semibold">
                View Product
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Category;