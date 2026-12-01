// userModel.js
const connection = require('./db');

// Get all users
function getAllUsers(callback) {
  connection.query('SELECT * FROM users', callback);
}

// Get a user by ID
function getUserById(id, callback) {
  connection.query('SELECT * FROM users WHERE id = ?', [id], callback);
}

// Create a new user
function createUser(user, callback) {
  const { name, email, age } = user;
  connection.query(
    'INSERT INTO users (name, email, age) VALUES (?, ?, ?)',
    [name, email, age],
    callback
  );
}

// Update a user
function updateUser(id, user, callback) {
  const { name, email, age } = user;
  connection.query(
    'UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?',
    [name, email, age, id],
    callback
  );
}

// Delete a user
function deleteUser(id, callback) {
  connection.query('DELETE FROM users WHERE id = ?', [id], callback);
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};