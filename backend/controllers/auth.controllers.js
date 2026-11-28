import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

const cookieOption = {
  httpOnly: true,
  sameSite: (process.env.NODE_ENV = "production" ? "none" : "lax"),
  secure: (process.env.NODE_ENV = "production"),
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(404)
        .json({ success: false, message: "Email and password are required" });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.cookie("token", token, cookieOption);
    res.status(200).json({ success: true, message: "Logged in successfully" });
  } catch (error) {
    console.log("Login Error:", error.message);
    res.status(500).json({ success: false, message: "Failed to login" });
  }
};

export const logout = async (req, res) => {
  res.clearCookie("token", { ...cookieOption, maxAge: undefined });
  res.status(200).json({ success: true, message: "Logged out successfully" });
};

export const getMe = async (req, res) => {
  res.status(200).json({ success: true, user: req.user });
};
