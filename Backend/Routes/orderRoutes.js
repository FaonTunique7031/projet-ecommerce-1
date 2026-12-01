const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const db = require('../Models/db');

// Middleware to verify token
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
}

// Place a new order
router.post('/create', authenticateToken, (req, res) => {
  const { name, address, city, zip } = req.body;

  // Fetch user's cart
  const getCartQuery = `
    SELECT c.product_id, c.quantity, p.price
    FROM cart c
    JOIN products p ON c.product_id = p.id
    WHERE c.user_id = ?
  `;

  db.query(getCartQuery, [req.user.id], (err, cartItems) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    if (cartItems.length === 0) return res.status(400).json({ message: 'Cart is empty' });

   
    const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    
    const insertOrderQuery = `
      INSERT INTO orders (user_id, total_amount, name, address, city, zip)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    db.query(insertOrderQuery, [req.user.id, totalAmount, name, address, city, zip], (err, result) => {
      if (err) return res.status(500).json({ message: 'Order creation failed', error: err });

      const orderId = result.insertId;

      // Insert items into order_items table
      const orderItems = cartItems.map(item => [orderId, item.product_id, item.quantity, item.price]);
      const insertItemsQuery = `
        INSERT INTO order_items (order_id, product_id, quantity, price)
        VALUES ?
      `;
      db.query(insertItemsQuery, [orderItems], (err) => {
        if (err) return res.status(500).json({ message: 'Order items insertion failed', error: err });

        // Clear user's cart
        db.query('DELETE FROM cart WHERE user_id = ?', [req.user.id], (err) => {
          if (err) return res.status(500).json({ message: 'Failed to clear cart', error: err });

          res.status(201).json({ message: 'Order placed successfully', orderId, totalAmount });
        });
      });
    });
  });
});

// Get user orders
router.get('/my-orders', authenticateToken, (req, res) => {
  const query = `
    SELECT o.id AS order_id, o.total_amount, o.status, o.created_at,
           oi.product_id, oi.quantity, oi.price, p.name AS product_name
    FROM orders o
    JOIN order_items oi ON o.id = oi.order_id
    JOIN products p ON oi.product_id = p.id
    WHERE o.user_id = ?
    ORDER BY o.created_at DESC
  `;
  db.query(query, [req.user.id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Failed to fetch orders', error: err });
    res.json(results);
  });
});

module.exports = router;
