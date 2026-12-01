module.exports = (connection) => {
  const express = require('express');
  const router = express.Router();
  const verifyToken = require('../middleware/verifyToken');

  // Add to cart
  router.post('/add', verifyToken, (req, res) => {
    const userId = req.userId;
    const { product_id, quantity } = req.body;

    if (!product_id || !quantity) {
      return res.status(400).json({ message: 'Product ID and quantity are required' });
    }

    const query = `
      INSERT INTO cart (user_id, product_id, quantity)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)
    `;

    connection.query(query, [userId, product_id, quantity], (err) => {
      if (err) return res.status(500).json({ message: 'Database error', error: err });
      res.status(200).json({ message: 'Product added to cart' });
    });
  });

  // Get cart items
  router.get('/', verifyToken, (req, res) => {
    const userId = req.userId;

    const query = `
      SELECT c.id, p.name, p.price, c.quantity, (p.price * c.quantity) AS total
      FROM cart c
      JOIN products p ON c.product_id = p.id
      WHERE c.user_id = ?
    `;

    connection.query(query, [userId], (err, results) => {
      if (err) return res.status(500).json({ message: 'Database error', error: err });
      res.status(200).json(results);
    });
  });

  // Remove item
  router.delete('/remove/:productId', verifyToken, (req, res) => {
    const userId = req.userId;
    const productId = req.params.productId;

    connection.query(
      'DELETE FROM cart WHERE user_id = ? AND product_id = ?',
      [userId, productId],
      (err) => {
        if (err) return res.status(500).json({ message: 'Database error', error: err });
        res.status(200).json({ message: 'Item removed from cart' });
      }
    );
  });

  // Clear cart
  router.delete('/clear', verifyToken, (req, res) => {
    const userId = req.userId;

    connection.query('DELETE FROM cart WHERE user_id = ?', [userId], (err) => {
      if (err) return res.status(500).json({ message: 'Database error', error: err });
      res.status(200).json({ message: 'Cart cleared successfully' });
    });
  });

  return router;
};
