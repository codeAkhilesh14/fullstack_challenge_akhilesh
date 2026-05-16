import asyncHandler from "express-async-handler";
import { User } from "../models/User.js";
import { clearAuthCookie, generateToken, setAuthCookie } from "../utils/generateToken.js";
import { createHttpError, sendSuccess } from "../utils/apiResponse.js";

const authPayload = (user, token) => ({ user, token });

export const signup = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) throw createHttpError("Name, email and password are required");
  if (password.length < 6) throw createHttpError("Password must be at least 6 characters");

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) throw createHttpError("Email is already registered", 409);

  const user = await User.create({ name, email, password });
  const token = generateToken(user._id);
  setAuthCookie(res, token);
  sendSuccess(res, authPayload(user, token), "Signup successful", 201);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) throw createHttpError("Email and password are required");

  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    throw createHttpError("Invalid email or password", 401);
  }

  const token = generateToken(user._id);
  setAuthCookie(res, token);
  sendSuccess(res, authPayload(user, token), "Login successful");
});

export const logout = asyncHandler(async (_req, res) => {
  clearAuthCookie(res);
  sendSuccess(res, null, "Logged out");
});

export const me = asyncHandler(async (req, res) => {
  sendSuccess(res, { user: req.user }, "Current user");
});
