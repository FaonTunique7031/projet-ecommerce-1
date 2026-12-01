module.exports = (connection) => {
  const express = require('express');
  const router = express.Router();

  // Get all products
  router.get('/', (req, res) => {
    connection.query('SELECT * FROM products', (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    });
  });

  // Get a single product by ID
  router.get('/:id', (req, res) => {
    const { id } = req.params;
    connection.query('SELECT * FROM products WHERE id = ?', [id], (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.length === 0) return res.status(404).json({ message: 'Product not found' });
      res.json(results[0]);
    });
  });

  // Create a new product
  router.post('/', (req, res) => {
    const { name, price, category, rating, image } = req.body;

    // Validate input
    if (!name || price == null || !category || rating == null || !image) {
      return res.status(400).json({ message: 'Name, price, category, rating, and image are required' });
    }

    const sql = `
      INSERT INTO products (name, price, category, rating, image)
      VALUES (?, ?, ?, ?, ?)
    `;
    connection.query(sql, [name, price, category, rating, image], (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: 'Product created', id: results.insertId });
    });
  });

  // Update a product by ID
  router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { name, price, category, rating, image } = req.body;

    if (!name || price == null || !category || rating == null || !image) {
      return res.status(400).json({ message: 'Name, price, category, rating, and image are required' });
    }

    const sql = `
      UPDATE products
      SET name = ?, price = ?, category = ?, rating = ?, image = ?
      WHERE id = ?
    `;
    connection.query(sql, [name, price, category, rating, image, id], (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.affectedRows === 0) return res.status(404).json({ message: 'Product not found' });
      res.json({ message: 'Product updated' });
    });
  });

  // Delete a product by ID
  router.delete('/:id', (req, res) => {
    const { id } = req.params;
    connection.query('DELETE FROM products WHERE id = ?', [id], (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.affectedRows === 0) return res.status(404).json({ message: 'Product not found' });
      res.json({ message: 'Product deleted' });
    });
  });

  return router;
};
