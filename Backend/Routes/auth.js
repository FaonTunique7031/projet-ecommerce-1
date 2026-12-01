const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'yoursecretkey';

module.exports = (connection) => {
  const router = express.Router();

  // Register user
  router.post('/auth/register', (req, res) => {
    const { firstName, lastName, email, password } = req.body;
    const hashedPassword = bcrypt.hashSync(password, 10);

    connection.query(
      'INSERT INTO users (first_name,last_name, email, password) VALUES (?,?, ?, ?)',
    [firstName, lastName, email, hashedPassword],
      (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'User registered successfully' });
      }
    );
  });

  // Login user
  router.post('/auth/login', (req, res) => {
   console.log("Request body:", req.body);
    const { email, password } = req.body;
   console.log(req.body);
    connection.query(
      'SELECT * FROM users WHERE email = ?', 
      [email], 
      (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(400).json({ error: 'Invalid email or password' });

        const user = results[0];
        const validPassword = bcrypt.compareSync(password, user.password);
        if (!validPassword) return res.status(400).json({ error: 'Invalid email or password' });

        const token = jwt.sign(
          { id: user.id, email: user.email },
          SECRET_KEY,
          { expiresIn: '1h' }
        );

res.json({ message: 'Login successful', token, name: user.first_name });
      }
    );
  });

  return router;
};
