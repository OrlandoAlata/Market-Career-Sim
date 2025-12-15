import client from "./client.js";

export const fetchOrderProducts = async (userId) => {
  const SQL = `
    SELECT orders_products.*
    FROM orders_products
    JOIN orders
        ON orders.id = orders_products.order_id
    JOIN users
        ON users.id = orders.user_id
    WHERE users.id = $1
    `;
  const response = await client.query(SQL, [userId]);
  return response.rows;
};

export const createOrderProduct = async ({
  order_id,
  product_id,
  quantity,
}) => {
  const SQL = `
    INSERT INTO orders_products(order_id, product_id, quantity)
    VALUES ($1, $2, $3)
    RETURNING *
    `;
  const response = await client.query(SQL, [order_id, product_id, quantity]);
  return response.rows[0];
};

export const updateOrderProduct = async (orderProduct) => {
  if (orderProduct.quantity <= 0) {
    throw Error("Order quantity cannot be less than 0");
  }
  const SQL = `
    UPDATE orders_products
    SET quantity = $1
    WHERE order_id = $2 AND product_id = $3
    RETURNING *
    `;

  const response = await client.query(SQL, [
    orderProduct.quantity,
    orderProduct.order_id,
    orderProduct.product_id,
  ]);
  return response.rows[0];
};
