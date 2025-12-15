import express from "express";
import usersRoute from "./users.js";
import productsRoute from "./products.js";
import authRoute from "./auth.js";
import ordersProductRoute from "./orders_products.js";
import ordersRoute from "./orders.js";
const app = express.Router();

app.use("/users", usersRoute);
app.use("products", productsRoute);
app.use("/auth", authRoute);
app.use("/orders_products", ordersProductRoute);
app.use("/orders", ordersRoute);

export default app;
