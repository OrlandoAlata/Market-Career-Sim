import express from "express";
const app = express.Router();
import { isLoggedIn } from "../middleware/auth.js";
import { fetchOrders, fetchOrdersById, updateOrder } from "../db/orders.js";

app.get("/", isLoggedIn, async (req, res) => {
  res.send(await fetchOrders(req.user.id));
});

app.get("/:id", isLoggedIn, async (req, res) => {
  const order = await fetchOrdersById(req.params.id, req.user.id);
  res.send(order);
});

app.put("/:id", isLoggedIn, async (req, res) => {
  res.send(await updateOrder({ ...req.body, id: req.params.id }));
});

export default app;
