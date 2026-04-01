import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { trackPageVisit, trackPageLeave } from '../utils/trackUser';

const Product = () => {
  const { productId } = useParams();

  useEffect(() => {
    trackPageVisit(`Product-${productId}`);
    return () => trackPageLeave(`Product-${productId}`);
  }, [productId]);

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold">Product: {productId}</h1>
      <p className="mt-2">Description of {productId} goes here.</p>
    </div>
  );
};

export default Product;