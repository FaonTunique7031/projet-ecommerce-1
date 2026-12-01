// No Mongoose needed

// Just export SQL helper functions for product operations
module.exports = (connection) => {
  return {
    // Get all products
    getAll: (callback) => {
      const sql = 'SELECT * FROM products';
      connection.query(sql, callback);
    },

    // Get product by ID
    getById: (id, callback) => {
      const sql = 'SELECT * FROM products WHERE id = ?';
      connection.query(sql, [id], callback);
    },

    // Create a new product
    create: ({ name, price, stock }, callback) => {
      const sql = 'INSERT INTO products (name, price, stock) VALUES (?, ?, ?)';
      connection.query(sql, [name, price, stock], callback);
    },

    // Update a product
    update: (id, { name, price, stock }, callback) => {
      const sql = 'UPDATE products SET name = ?, price = ?, stock = ? WHERE id = ?';
      connection.query(sql, [name, price, stock, id], callback);
    },

    // Delete a product
    delete: (id, callback) => {
      const sql = 'DELETE FROM products WHERE id = ?';
      connection.query(sql, [id], callback);
    }
  };
};
