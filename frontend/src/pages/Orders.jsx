import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import { toast } from 'react-toastify';

const Orders = () => {
  const { currency, user } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching orders...');
      const token = localStorage.getItem('token');
      
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch('http://localhost:5000/api/orders', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Response status:', response.status);
      
      // Check if response is OK before parsing JSON
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log('Orders API response:', data);
      
      if (data.success) {
        setOrders(data.data || []); // Ensure it's always an array
        if (data.data && data.data.length === 0) {
          toast.info('No orders found. Place your first order!');
        }
      } else {
        throw new Error(data.message || 'Failed to load orders');
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      setError(error.message);
      toast.error(`Failed to load orders: ${error.message}`);
      
      // For debugging: Show sample orders if API fails
      if (process.env.NODE_ENV === 'development') {
        setOrders(getSampleOrders());
        toast.info('Showing sample orders for demonstration');
      }
    } finally {
      setLoading(false);
    }
  };

  // Sample orders for debugging
  const getSampleOrders = () => [
    {
      _id: 'order_1',
      userId: 'user_1',
      items: [
        {
          productId: 'aaaaa',
          name: 'Nojjumi Kitab',
          author: 'Muhammad Alamgir Taimur',
          image: '/images/p_img1.png',
          size: 'Hardcopy',
          quantity: 1,
          price: 585
        }
      ],
      totalAmount: 645,
      shippingAddress: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        address: '123 Main St',
        city: 'Dhaka',
        zipcode: '1200',
        phone: '+880123456789'
      },
      paymentMethod: 'cod',
      paymentStatus: 'pending',
      orderStatus: 'processing',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: 'order_2',
      userId: 'user_1',
      items: [
        {
          productId: 'aaaab',
          name: 'Detective Kaga Series',
          author: 'Keigo Higashino',
          image: '/images/p_img2.png',
          size: 'Paperback',
          quantity: 2,
          price: 1400
        }
      ],
      totalAmount: 2860,
      shippingAddress: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        address: '123 Main St',
        city: 'Dhaka',
        zipcode: '1200',
        phone: '+880123456789'
      },
      paymentMethod: 'bkash',
      paymentStatus: 'completed',
      orderStatus: 'shipped',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'processing': return 'bg-yellow-500';
      case 'shipped': return 'bg-blue-500';
      case 'delivered': return 'bg-green-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'processing': return 'Processing';
      case 'shipped': return 'Shipped';
      case 'delivered': return 'Delivered';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return 'Invalid date';
    }
  };

  const retryFetch = () => {
    fetchOrders();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
        <span className="ml-3 text-gray-600">Loading orders...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="border-t pt-16 text-center">
        <div className='text-2xl mb-8'>
          <Title text1={'YOUR'} text2={'ORDERS'}/>
        </div>
        <p className="text-gray-600">Please login to view your orders</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="border-t pt-16 text-center">
        <div className='text-2xl mb-8'>
          <Title text1={'YOUR'} text2={'ORDERS'}/>
        </div>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <p className="font-bold">Error loading orders</p>
          <p className="text-sm">{error}</p>
        </div>
        <button
          onClick={retryFetch}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Try Again
        </button>
        <div className="mt-8 p-4 bg-gray-100 rounded">
          <p className="text-sm text-gray-600">
            Make sure your backend server is running on http://localhost:5000
          </p>
          <p className="text-sm text-gray-600">
            Check browser console for detailed error messages
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className='border-t pt-16'>
      
      <div className='text-2xl mb-8'>
        <Title text1={'YOUR'} text2={'ORDERS'}/>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-12">
          <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded mb-4">
            <p className="font-bold">No orders yet</p>
            <p className="text-sm">Your orders will appear here once you place them</p>
          </div>
          <button
            onClick={() => window.location.href = '/collection'}
            className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order._id} className="border rounded-lg p-6 bg-white shadow-sm">
              {/* Order Header */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="font-semibold">Order #{order._id?.slice(-8)?.toUpperCase() || 'N/A'}</p>
                  <p className="text-sm text-gray-600">
                    Placed on {formatDate(order.createdAt)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">{currency}{order.totalAmount || 0}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`w-2 h-2 rounded-full ${getStatusColor(order.orderStatus)}`}></span>
                    <span className="text-sm capitalize">
                      {getStatusText(order.orderStatus || 'processing')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="border-t pt-4">
                {order.items?.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 py-3">
                    <img 
                      src={item.image || '/images/placeholder-book.jpg'} 
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                      onError={(e) => {
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjMyIiB5PSIzMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiBmaWxsPSIjNkM3Mjc5Ij5Cb29rPC90ZXh0Pgo8L3N2Zz4K';
                      }}
                    />
                    <div className="flex-1">
                      <p className="font-medium">{item.name || 'Unknown Product'}</p>
                      <p className="text-sm text-gray-600">by {item.author || 'Unknown Author'}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span>Qty: {item.quantity || 1}</span>
                        <span>Size: {item.size || 'N/A'}</span>
                        <span>{currency}{item.price || 0} each</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Footer */}
              <div className="border-t pt-4 flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-600">
                    Payment: <span className="capitalize">{order.paymentMethod || 'N/A'}</span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Status: <span className="capitalize">{order.paymentStatus || 'pending'}</span>
                  </p>
                </div>
                <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 text-sm">
                  Track Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;