// const mongoose = require('mongoose');


// async function connectDB(uri) {
// try {
// await mongoose.connect(uri, {
// useNewUrlParser: true,
// useUnifiedTopology: true
// });
// console.log('MongoDB connected');
// } catch (err) {
// console.error('MongoDB connection error:', err.message);
// process.exit(1);
// }
// }

// server/config/db.js
const mongoose = require('mongoose');

const connectDB = async (uri) => {
  try {
    await mongoose.connect(uri);
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;



