import { findUserByToken } from "../db/auth.js";

export const isLoggedIn = async (req, next) => {
  const user = await findUserByToken(req.headers.authorization);
  req.user = user;
  next();
};
