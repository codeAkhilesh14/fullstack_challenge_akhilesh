import asyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { createHttpError } from "../utils/apiResponse.js";

export const protect = asyncHandler(async (req, _res, next) => {
  const headerToken = req.headers.authorization?.startsWith("Bearer ")
    ? req.headers.authorization.split(" ")[1]
    : null;
  const token = req.cookies?.token || headerToken;

  if (!token) {
    throw createHttpError("Authentication required", 401);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    if (!user) throw createHttpError("User not found", 401);
    req.user = user;
    next();
  } catch (error) {
    throw createHttpError(error.message === "User not found" ? error.message : "Invalid or expired token", 401);
  }
});
