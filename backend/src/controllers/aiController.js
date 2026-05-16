import asyncHandler from "express-async-handler";
import { Note } from "../models/Note.js";
import { analyzeNote, bulletizeNote, improveNote } from "../services/aiService.js";
import { createHttpError, sendSuccess } from "../utils/apiResponse.js";

const findOwnedNote = async (id, userId) => {
  const note = await Note.findOne({ _id: id, user: userId });
  if (!note) throw createHttpError("Note not found", 404);
  return note;
};

export const analyze = asyncHandler(async (req, res) => {
  const note = await findOwnedNote(req.params.id, req.user._id);
  const result = await analyzeNote(note);
  note.aiSummary = result.summary;
  note.aiActionItems = result.action_items;
  note.aiSuggestedTitle = result.suggested_title;
  note.aiUsage.analyze += 1;
  await note.save();
  sendSuccess(res, { result, note }, "AI analysis complete");
});

export const improve = asyncHandler(async (req, res) => {
  const note = await findOwnedNote(req.params.id, req.user._id);
  const improvedContent = await improveNote(note);
  note.content = improvedContent;
  note.aiUsage.improve += 1;
  await note.save();
  sendSuccess(res, { content: improvedContent, note }, "Note improved");
});

export const bullets = asyncHandler(async (req, res) => {
  const note = await findOwnedNote(req.params.id, req.user._id);
  const bulletContent = await bulletizeNote(note);
  note.content = bulletContent;
  note.aiUsage.bullets += 1;
  await note.save();
  sendSuccess(res, { content: bulletContent, note }, "Note converted to bullets");
});
