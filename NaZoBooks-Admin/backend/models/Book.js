const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  subcategory: {
    type: String
  },
  format: {
    type: String,
    enum: ['hardcopy', 'paperback'],
    default: 'paperback'
  },
  inStock: {
    type: Boolean,
    default: true
  },
  bestseller: {
    type: Boolean,
    default: false
  },
  stockCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Book', bookSchema);