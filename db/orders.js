import client from "./client.js";

//fetch all orders//
export const fetchOrders = async (userId) => {
  const SQL = `
    SELECT *
    FROM orders
    WHERE user_id = $1
    `;
  let response = await client.query(SQL, [userId]);
  const cart = response.rows.find((order) => {
    return order.is_cart;
  });
  if (!cart) {
    const CREATECART = `
    INSERT INTO orders(is_cart, user_id)
    VALUES (true, $1)
    `;
    await client.query(CREATECART, [userId]);
    response = await client.query(SQL, [userId]);
  }
  return response.rows;
};

//fetch single order by ID//
export const fetchOrdersById = async (orderId, userId) => {
  const SQL = `
    SELECT *
    FROM orders
    WHERE id = $1 AND user_id = $2
    `;
  const response = await client.query(SQL, [order.is_cart, order.id]);
  return response.rows[0];
};

export const updateOrder = async (order) => {
  const SQL = `
    UPDATE orders
    SET is_cart = $1
    WHERE id = $2
    RETURNING *
    `;
  const response = await client.query(SQL, [order.is_cart, order.id]);
  return response.rows[0];
};
