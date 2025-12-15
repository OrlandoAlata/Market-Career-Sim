import client from "./client.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const findUserByToken = async (token) => {
  try {
    const payload = jwt.verify(token, process.env.JWT);
    const SQL = `
        SELECT id, username
        FROM users
        WHERE id = $1
        `;
    const response = await client.query(SQL, [payload.id]);
    if (!response.rows.length) {
      const error = Error("bad token");
      error.status = 401;
      throw error;
    }
    return response.rows[0];
  } catch (e) {
    const error = new Error("bad token");
    error.status = 401;
    throw error;
  }
};

export const authenticate = async (credentials) => {
  const SQL = `
    SELECT id, password
    FROM users
    WHERE username = $1
    `;
  const response = await client.query(SQL, [credentials.username]);
  if (!response.rows.length) {
    const error = Error("incorrect credentials");
    error.status = 401;
    throw error;
  }
  const valid = await bcrypt.compare(
    credentials.password,
    response.rows[0].password
  );
  if (!valid) {
    const error = Error("incorrect credentials");
    error.status = 401;
    throw error;
  }
  const token = await jwt.sign({ id: response.rows[0].id }, process.env.JWT);
  return { token };
};
