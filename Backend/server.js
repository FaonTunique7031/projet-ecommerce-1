const express = require('express');
const mysql = require('mysql2');
require('dotenv').config();
const cors = require('cors');
const authRoutes = require('c:/xampp/htdocs/project/Backend/Routes/auth');
const userRoutes = require('./Routes/userroutes');
const productRoutes = require('./Routes/productroutes');
const cartRoutes = require('./Routes/cart');
const paymentRoutes = require('./Routes/paymentroutes');
const app = express();
app.use(express.json());
app.use(cors());
// MySQL connection

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: "", // or process.env.DB_PASSWORD if you added it in .env
  database: process.env.DB_NAME
});

connection.connect((err) => {
  if (err) {
    console.error('❌ MySQL connection error:', err);
    process.exit(1);
  }
  console.log('✅ Connected to MySQL!');
});


connection.query('SELECT * FROM products', (err, results) => {
  if (err) {
    console.error(err);
  } else {
    console.log('Products:', results);
  }
});
const orderRoutes = require("c:/xampp/htdocs/project/Backend/Routes/orderRoutes");
app.use('/api/orders', orderRoutes);
app.use('/api/payment', paymentRoutes);

app.use('/api/users', userRoutes(connection));
app.use('/api/products', productRoutes(connection));
app.use('/api', authRoutes(connection));
app.use('/api/cart', cartRoutes(connection));
// Test route
app.get('/', (req, res) => {
  res.send('Backend is running with MySQL!');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
