import Order from '../models/Order.js';
import Cart from '../models/Cart.js';

// Create new order
export const createOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod, paymentData } = req.body;
    const userId = req.user._id;

    // Get user's cart
    const cart = await Cart.findOne({ userId })
      .populate('items.productId', 'name author price image');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    // Prepare order items from cart
    const orderItems = cart.items.map(item => ({
      productId: item.productId._id,
      name: item.productId.name,
      author: item.productId.author,
      image: item.productId.image?.[0] || '/images/placeholder-book.jpg',
      size: item.size,
      quantity: item.quantity,
      price: item.price
    }));

    // Create order
    const order = new Order({
      userId,
      items: orderItems,
      totalAmount: cart.totalAmount,
      shippingAddress,
      paymentMethod: paymentMethod || 'cod',
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'completed',
      orderStatus: 'processing',
      paymentData: paymentData || null
    });

    await order.save();

    // Clear the cart after successful order
    await Cart.findOneAndUpdate(
      { userId },
      { $set: { items: [], totalAmount: 0 } }
    );

    res.status(201).json({
      success: true,
      data: order,
      message: 'Order created successfully'
    });

  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create order: ' + error.message
    });
  }
};

// Get user's orders
export const getOrders = async (req, res) => {
  try {
    const userId = req.user._id;
    const orders = await Order.find({ userId })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: orders,
      count: orders.length
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders'
    });
  }
};

// Get single order - ADD THIS MISSING FUNCTION
export const getOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const order = await Order.findOne({ _id: id, userId });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order'
    });
  }
};