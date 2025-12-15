import express from "express";
const app = express.Router();
import { fetchProducts } from "../db/products.js";

app.get("/", async (res) => {
  res.send(await fetchProducts());
});

export default app;
