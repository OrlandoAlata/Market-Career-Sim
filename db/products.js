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

//fetch all products//
export const fetchProducts = async () => {
  const SQL = `
    SELECT *
    FROM products
    `;
  const response = await client.query(SQL);
  return response.rows;
};

//fetch single product by id//
export const fetchProductById = async (id) => {
  const SQL = `
    SELECT *
    FROM products
    WHERE id = $1
    `;
  const response = await client.query(SQL, [id]);
  return response.rows[0];
};

export const fetchOrdersByProduct = async (productId, userId) => {
  const SQL = `
    SELECT orders.*
    FROM orders
    JOIN orders_products ON orders.id = orders_products.order_id
    WHERE orders_products.product_id = $1
    AND orders.user_id = $2
    `;
  const { rows } = await client.query(SQL, [productId, userId]);
  return rows;
};
