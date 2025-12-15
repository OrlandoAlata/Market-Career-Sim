import express from "express";
const app = express.Router();
import { fetchProducts, fetchProductById } from "../db/products.js";
import { isLoggedIn } from "#middleware/auth";

//get products//
app.get("/", async (res) => {
  res.send(await fetchProducts());
});

//get singular product by id//
app.get("/id", async (req, res) => {
  const product = await fetchProductById(req.params.id);
  if (!product) return res.status(404).send("Product not found");
  res.send(product);
});

//sending all orders that includes the product//
app.get("/:id/orders", isLoggedIn, async (req, res) => {
  const orders = await fetchOrdersByProduct(req.params.id, req.user.id);
  res.send(orders);
});

export default app;
