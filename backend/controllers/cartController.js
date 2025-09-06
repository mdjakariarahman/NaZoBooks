import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

// Get user's cart - FIXED
export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      // Return empty cart data instead of creating and saving a new cart
      return res.json({
        success: true,
        data: {
          userId: req.user._id,
          items: [],
          totalAmount: 0
        }
      });
    }

    // Manually populate product details since productId is String
    const populatedItems = await Promise.all(
      cart.items.map(async (item) => {
        try {
          const product = await Product.findOne({ _id: item.productId });
          return {
            ...item.toObject(),
            productId: {
              _id: product?._id,
              name: product?.name,
              author: product?.author,
              price: product?.price,
              image: product?.image
            }
          };
        } catch (error) {
          console.error('Error populating product:', error);
          return {
            ...item.toObject(),
            productId: null
          };
        }
      })
    );

    res.json({
      success: true,
      data: {
        ...cart.toObject(),
        items: populatedItems
      }
    });
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cart'
    });
  }
};

// Add to cart - FIXED
export const addToCart = async (req, res) => {
  try {
    const { productId, size, quantity = 1 } = req.body;

    // Check if product exists
    const product = await Product.findOne({ _id: productId });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    let cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      // Create new cart if doesn't exist
      cart = new Cart({
        userId: req.user._id,
        items: [{
          productId,
          size,
          quantity,
          price: product.price
        }],
        totalAmount: product.price * quantity
      });
    } else {
      // Check if item already exists in cart
      const existingItemIndex = cart.items.findIndex(
        item => item.productId === productId && item.size === size
      );

      if (existingItemIndex > -1) {
        // Update quantity if item exists
        cart.items[existingItemIndex].quantity += quantity;
      } else {
        // Add new item
        cart.items.push({
          productId,
          size,
          quantity,
          price: product.price
        });
      }

      // Recalculate total amount
      cart.totalAmount = cart.items.reduce((total, item) => {
        return total + (item.quantity * item.price);
      }, 0);
    }

    await cart.save();

    // Manually populate the response
    const populatedItems = await Promise.all(
      cart.items.map(async (item) => {
        const product = await Product.findOne({ _id: item.productId });
        return {
          ...item.toObject(),
          productId: {
            _id: product?._id,
            name: product?.name,
            author: product?.author,
            price: product?.price,
            image: product?.image
          }
        };
      })
    );

    res.json({
      success: true,
      data: {
        ...cart.toObject(),
        items: populatedItems
      }
    });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add to cart: ' + error.message
    });
  }
};

// Update cart item quantity
export const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const { productId } = req.params;
    const { size } = req.body;

    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const itemIndex = cart.items.findIndex(
      item => item.productId === productId && item.size === size
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    if (quantity <= 0) {
      // Remove item if quantity is 0 or less
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }

    // Recalculate total
    cart.totalAmount = cart.items.reduce((total, item) => {
      return total + (item.quantity * item.price);
    }, 0);

    await cart.save();

    // Manually populate the response
    const populatedItems = await Promise.all(
      cart.items.map(async (item) => {
        const product = await Product.findOne({ _id: item.productId });
        return {
          ...item.toObject(),
          productId: {
            _id: product?._id,
            name: product?.name,
            author: product?.author,
            price: product?.price,
            image: product?.image
          }
        };
      })
    );

    res.json({
      success: true,
      data: {
        ...cart.toObject(),
        items: populatedItems
      }
    });
  } catch (error) {
    console.error('Update cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update cart'
    });
  }
};

// Remove from cart
export const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    const { size } = req.body;

    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const itemIndex = cart.items.findIndex(
      item => item.productId === productId && item.size === size
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    cart.items.splice(itemIndex, 1);

    // Recalculate total
    cart.totalAmount = cart.items.reduce((total, item) => {
      return total + (item.quantity * item.price);
    }, 0);

    await cart.save();

    // Manually populate the response
    const populatedItems = await Promise.all(
      cart.items.map(async (item) => {
        const product = await Product.findOne({ _id: item.productId });
        return {
          ...item.toObject(),
          productId: {
            _id: product?._id,
            name: product?.name,
            author: product?.author,
            price: product?.price,
            image: product?.image
          }
        };
      })
    );

    res.json({
      success: true,
      data: {
        ...cart.toObject(),
        items: populatedItems
      }
    });
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to remove from cart'
    });
  }
};

// Clear entire cart
export const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id });
    
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    cart.items = [];
    cart.totalAmount = 0;

    await cart.save();

    res.json({
      success: true,
      message: 'Cart cleared successfully',
      data: cart
    });
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to clear cart'
    });
  }
};