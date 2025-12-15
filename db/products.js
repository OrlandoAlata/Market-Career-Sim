const client = require("./client");

const createProduct = async () => {
  const SQL = `
    INSERT INTO products(id, name, price)
    VALUES. ($1, $2,  $3)
    RETURNING *
    `;
  const response = await client.query(SQL, [
    product.title,
    product.description,
    product.price,
  ]);
  return response.rows[0];
};

const fetchProducts = async () => {
  const SQL = `
    SELECT *
    FROM products
    `;
  const response = await client.query(SQL);
  return response.rows;
};

module.exports = {
  createProduct,
  fetchProducts,
};
