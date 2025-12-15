import express from "express";
const app = express.Router();
import { isLoggedIn } from "../middleware/auth.js";
import { fetchOrders, updateOrder } from "../db/orders.js";

app.get("/", isLoggedIn, async (req, res) => {
  res.send(await fetchOrders(req.user.id));
});

app.put("/:id", isLoggedIn, async (req, res) => {
  res.send(await updateOrder({ ...req.body, id: req.params.id }));
});

export default app;
