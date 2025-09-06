import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const updateImagePaths = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Get all products using raw MongoDB driver to avoid validation issues
    const db = mongoose.connection.db;
    const productsCollection = db.collection('products');
    
    const products = await productsCollection.find({}).toArray();
    console.log(`Found ${products.length} products to update`);

    let updatedCount = 0;

    for (const product of products) {
      let needsUpdate = false;
      const updatedImages = [];

      // Process each image in the array
      for (const img of product.image) {
        if (typeof img === 'string') {
          // If image doesn't start with /images/ or http, add /images/ prefix
          if (!img.startsWith('/images/') && !img.startsWith('http')) {
            updatedImages.push(`/images/${img}`);
            needsUpdate = true;
          } else {
            updatedImages.push(img);
          }
        } else {
          updatedImages.push(img);
        }
      }

      // Only update if changes are needed
      if (needsUpdate) {
        await productsCollection.updateOne(
          { _id: product._id },
          { $set: { image: updatedImages } }
        );
        updatedCount++;
        console.log(`Updated: ${product.name}`);
      }
    }

    console.log(`\n✅ Successfully updated ${updatedCount} products`);
    console.log('All images now have correct paths like: /images/p_img1.png');
    
    process.exit(0);
  } catch (error) {
    console.error('Error updating image paths:', error);
    process.exit(1);
  }
};

updateImagePaths();