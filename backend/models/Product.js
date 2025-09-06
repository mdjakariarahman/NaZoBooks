import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  _id: {
    type: String, // Change from ObjectId to String
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  image: [{
    type: String,
    required: true
  }],
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Thriller', 'Religious', 'Horror', 'Kids']
  },
  subCategory: {
    type: String,
    required: true,
    enum: ['Fantasy', 'Islamic', 'Crime', 'Detective', 'Mystery']
  },
  sizes: [{
    type: String,
    required: true
  }],
  inStock: {
    type: Boolean,
    default: true
  },
  bestseller: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true,
  _id: false // This tells Mongoose not to auto-generate _id
});

export default mongoose.model('Product', productSchema);