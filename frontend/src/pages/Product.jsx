import { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import { toast } from 'react-toastify';

const Product = () => {
  const { productId } = useParams();
  const { currency, addToCart, user } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      console.log('Fetching product:', productId);
      
      const response = await fetch(`http://localhost:5000/api/products/${productId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Product data:', data);
      
      if (data.success && data.data) {
        setProductData(data.data);
        setImage(data.data.image?.[0] || '');
      } else {
        toast.error('Product not found');
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!size) {
      toast.error("Please select an option");
      return;
    }

    if (!user) {
      toast.error("Please login to add to cart");
      return;
    }

    try {
      await addToCart(productData._id, size);
      toast.success('Added to cart successfully!');
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
        <span className="ml-3 text-gray-600">Loading product...</span>
      </div>
    );
  }

  if (!productData) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Product Not Found</h2>
          <p className="text-gray-600">The product you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  // Get image URL - handle both relative and absolute paths
  const getImageUrl = (imgPath) => {
    if (imgPath.startsWith('http') || imgPath.startsWith('//')) {
      return imgPath;
    }
    return imgPath.startsWith('/') ? imgPath : `/${imgPath}`;
  };

  return (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        {/* Images */}
        <div className='flex-1 flex flex-col-reverse sm:flex-row gap-4'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {productData.image?.map((img, index) => (
              <img
                key={index}
                onClick={() => setImage(img)}
                src={getImageUrl(img)}
                className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer border-2 border-transparent hover:border-gray-300 rounded'
                alt={`${productData.name} view ${index + 1}`}
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDIwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjEwMCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2QzcyNzkiPkJvb2sgSW1hZ2U8L3RleHQ+Cjx0ZXh0IHg9IjEwMCIgeT0iMTcwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2QzcyNzkiPk5vdCBBdmFpbGFibGU8L3RleHQ+Cjwvc3ZnPgo=';
                }}
              />
            ))}
          </div>
          <div className='w-full sm:w-[80%]'>
            {image && (
              <img 
                className='w-full h-auto rounded-lg shadow-md' 
                src={getImageUrl(image)} 
                alt={productData.name}
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjUwMCIgdmlld0JveD0iMCAwIDQwMCA1MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNTAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjIwMCIgeT0iMjUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiM2QzcyNzkiPkJvb2sgSW1hZ2U8L3RleHQ+Cjx0ZXh0IHg9IjIwMCIgeT0iMjkwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM2QzcyNzkiPk5vdCBBdmFpbGFibGU8L3RleHQ+Cjwvc3ZnPgo=';
                }}
              />
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2 text-gray-900'>{productData.name}</h1>
          <p className='text-gray-600 text-lg font-medium mt-1'>Author: {productData.author}</p>

          <div className='flex items-center gap-1 mt-4'>
            {[1, 2, 3, 4].map((star) => (
              <img key={star} src={assets.star_icon} alt="star" className='w-5 h-5' />
            ))}
            <img src={assets.star_dull_icon} alt="star" className='w-5 h-5' />
            <p className='pl-2 text-gray-600'>(122 reviews)</p>
          </div>

          <p className='mt-5 text-3xl font-bold text-gray-900'>{currency}{productData.price}</p>
          
          <div className='mt-4 p-4 bg-gray-50 rounded-lg'>
            <p className='text-green-600 font-semibold'>✓ In Stock</p>
            <p className='text-sm text-gray-600 mt-1'>Free delivery on orders over ৳500</p>
          </div>

          <p className='mt-5 text-gray-700 leading-relaxed'>{productData.description}</p>

          {/* Quantity Selector */}
          <div className='flex flex-col gap-4 my-6'>
            <p className='font-medium text-gray-900'>Quantity</p>
            <div className='flex items-center gap-3'>
              <button
                onClick={() => handleQuantityChange(-1)}
                className='w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100'
              >
                -
              </button>
              <span className='w-12 text-center text-lg font-medium'>{quantity}</span>
              <button
                onClick={() => handleQuantityChange(1)}
                className='w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100'
              >
                +
              </button>
            </div>
          </div>

          {/* Size Selection */}
          <div className='flex flex-col gap-4 my-6'>
            <p className='font-medium text-gray-900'>Select Option</p>
            <div className='flex gap-3 flex-wrap'>
              {productData.sizes?.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => setSize(s)}
                  className={`border-2 py-2 px-6 rounded-lg font-medium transition-all duration-200 ${
                    size === s 
                      ? 'border-orange-500 bg-orange-50 text-orange-700' 
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={!size}
            className={`w-full py-4 rounded-lg text-white font-semibold transition-all duration-200 ${
              !size 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-black hover:bg-gray-800 active:bg-gray-900'
            }`}
          >
            {!size ? 'SELECT AN OPTION' : 'ADD TO CART'}
          </button>

          <hr className='mt-8 border-gray-200' />
          
          <div className='text-sm text-gray-600 mt-5 flex flex-col gap-2'>
            <div className='flex items-center gap-2'>
              <span className='text-green-600'>✓</span>
              <p>Original Print</p>
            </div>
            <div className='flex items-center gap-2'>
              <span className='text-green-600'>✓</span>
              <p>Cash on delivery available</p>
            </div>
            <div className='flex items-center gap-2'>
              <span className='text-green-600'>✓</span>
              <p>Easy return and exchange within 7 days</p>
            </div>
          </div>
        </div>
      </div>

      {/* Description & Reviews Section */}
      <div className='mt-16 border-t pt-8'>
        <div className='flex border-b'>
          <button className='border-b-2 border-black px-6 py-3 text-sm font-medium text-black'>
            Description
          </button>
          <button className='px-6 py-3 text-sm font-medium text-gray-500 hover:text-black'>
            Reviews (122)
          </button>
        </div>
        
        <div className='px-6 py-8'>
          <h3 className='text-lg font-semibold mb-4'>Product Details</h3>
          <div className='prose prose-gray max-w-none'>
            <p className='text-gray-700 leading-7'>{productData.description}</p>
            
            <div className='mt-6 grid grid-cols-1 md:grid-cols-2 gap-6'>
              <div>
                <h4 className='font-semibold mb-2'>Specifications</h4>
                <ul className='text-sm text-gray-600 space-y-1'>
                  <li><strong>Category:</strong> {productData.category}</li>
                  <li><strong>Sub-category:</strong> {productData.subCategory}</li>
                  <li><strong>Format:</strong> {productData.sizes?.join(', ')}</li>
                  <li><strong>Status:</strong> In Stock</li>
                </ul>
              </div>
              
              <div>
                <h4 className='font-semibold mb-2'>Shipping Info</h4>
                <ul className='text-sm text-gray-600 space-y-1'>
                  <li>Free shipping on orders over ৳500</li>
                  <li>Delivery within 3-5 business days</li>
                  <li>Cash on delivery available</li>
                  <li>7-day return policy</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;