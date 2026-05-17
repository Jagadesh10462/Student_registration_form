// const express = require('express');
// const connectDB = require('./config/db'); // Make sure the path is correct

// const app = express();

// // Connect directly to MongoDB (no .env needed)
// connectDB('mongodb://localhost:27017'); // Connects to default 'test' database

// app.use(express.json());

// // Test route
// app.get('/', (req, res) => {
//   res.send('Server is running and connected to MongoDB!');
// });

// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

// const express = require('express');
// const cors = require('cors');
// const connectDB = require('./config/db');
// const studentRoutes = require('./routes/studentRoutes');
// require('dotenv').config();

// const app = express();

// // Connect to MongoDB
// connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/student_registration');

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use('/api/students', studentRoutes);

// app.get('/', (req, res) => {
//   res.send('Server is running!');
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

//or

// const express = require('express');
// const cors = require('cors');
// const connectDB = require('./config/db');
// const studentRoutes = require('./routes/studentRoutes');
// require('dotenv').config();

// const app = express();

// // Connect to MongoDB
// connectDB(process.env.MONGO_URI); // Uses default database if no name

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use('/api/students', studentRoutes);

// app.get('/', (req, res) => {
//   res.send('Server is running!');
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');
require('dotenv').config();

const app = express();

// Connect to MongoDB
connectDB(process.env.MONGO_URI);

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/students', studentRoutes);

app.get('/', (req, res) => {
  res.send('Server is running!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
