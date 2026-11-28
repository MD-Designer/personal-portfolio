import express from "express";
import { getMe, login, logout } from "../controllers/auth.controllers.js";
import { protect } from "../middlewares/auth.middleware.js";
import rateLimit from "express-rate-limit";

const routur = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts, try again after 15 minutes",
  },
});

routur.post("/login", loginLimiter, login);
routur.post("/logout", logout);
routur.get("/me", protect, getMe);

export default routur;
