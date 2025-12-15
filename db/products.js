import client from "./client.js";

export const createProduct = async (product) => {
  const SQL = `
    INSERT INTO products(name, description, price)
    VALUES ($1, $2,  $3)
    RETURNING *
    `;
  const response = await client.query(SQL, [
    product.name,
    product.description,
    product.price,
  ]);
  return response.rows[0];
};

export const fetchProducts = async () => {
  const SQL = `
    SELECT *
    FROM products
    `;
  const response = await client.query(SQL);
  return response.rows;
};
