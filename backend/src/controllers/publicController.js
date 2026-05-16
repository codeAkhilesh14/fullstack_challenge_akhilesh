import asyncHandler from "express-async-handler";
import { Note } from "../models/Note.js";
import { createHttpError, sendSuccess } from "../utils/apiResponse.js";

export const getPublicNote = asyncHandler(async (req, res) => {
  const note = await Note.findOne({ shareId: req.params.shareId, isPublic: true }).populate("user", "name avatar");
  if (!note) throw createHttpError("Public note not found", 404);
  sendSuccess(res, { note }, "Public note fetched");
});
