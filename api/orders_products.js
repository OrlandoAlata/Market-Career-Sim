import express from "express";
const app = express.Router();
import { isLoggedIn } from "../middleware/auth.js";
import {
  fetchOrderProducts,
  createOrderProduct,
} from "../db/order_products.js";

app.get("/", isLoggedIn, async (req, res) => {
  res.send(await fetchOrderProducts(req.user.id));
});

app.post("/", isLoggedIn, async (req, res) => {
  res.send(await createOrderProduct(req.body));
});

export default app;
