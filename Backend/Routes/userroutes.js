const express = require('express');
const router = express.Router();

module.exports = (connection) => {
  // Create a user
  router.post('/', (req, res) => {
    const { first_name, last_name, email, password } = req.body;
    const sql = 'INSERT INTO users (first_name, last_name, email, password) VALUES (?, ?, ?, ?)';
    connection.query(sql, [first_name, last_name, email, password], (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'User created successfully', userId: result.insertId });
    });
  });

  // Get all users
  router.get('/', (req, res) => {
    const sql = 'SELECT id, first_name, last_name, email FROM users';
    connection.query(sql, (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    });
  });
router.put('/:id', (req, res) => {
    const { first_name, last_name, email } = req.body;

    const sql = `
      UPDATE users
      SET first_name = ?, last_name = ?, email = ?
      WHERE id = ?
    `;

    connection.query(sql, [first_name, last_name, email, req.params.id], (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json({ message: 'User updated successfully' });
    });
  });

  // Get user by ID
  router.get('/:id', (req, res) => {
    const sql = 'SELECT id, first_name, last_name, email FROM users WHERE id = ?';
    connection.query(sql, [req.params.id], (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.length === 0) return res.status(404).json({ message: 'User not found' });
      res.json(results[0]);
    });
  });
  
// Delete user by ID
router.delete('/:id', (req, res) => {
  const sql = 'DELETE FROM users WHERE id = ?';
  connection.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User deleted successfully' });
  });
});


  return router;
};
