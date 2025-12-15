import express from "express";
const app = express.Router();
import { authenticate } from "../db/auth.js";
import { isLoggedIn } from "../middleware/auth.js";

//register new user
app.post("/register", async (req, next) => {
  try {
    const user = await createUser(req.body);
  } catch (error) {
    next(error);
  }
});

//login user
app.post("/login", async (req, res) => {
  try {
    const token = await authenticate(req.body);
    res.send(token);
  } catch (error) {
    res.status(401).send({ error: error.message });
  }
});

//logged in user
app.get("/me", isLoggedIn, async (req, res) => {
  res.send(req.user);
});

export default app;
