const mongoose = require('mongoose');
const Admin = require('./models/Admin');
const dotenv = require('dotenv');
dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ username: 'admin' });
    
    if (!existingAdmin) {
      const admin = new Admin({
        username: 'admin',
        email: 'admin@nazobooks.com',
        password: 'admin123'
      });
      
      await admin.save();
      console.log('Admin user created successfully');
      console.log('Username: admin');
      console.log('Password: admin123');
      console.log('Please change this password after first login!');
    } else {
      console.log('Admin user already exists');
    }
    
    process.exit();
  })
  .catch(err => {
    console.error('Error creating admin user:', err);
    process.exit(1);
  });