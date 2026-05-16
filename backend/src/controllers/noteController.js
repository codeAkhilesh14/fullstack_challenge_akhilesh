import asyncHandler from "express-async-handler";
import { Note } from "../models/Note.js";
import { createHttpError, sendSuccess } from "../utils/apiResponse.js";
import { parseNotePayload } from "../validators/noteValidators.js";

const findOwnedNote = async (id, userId) => {
  const note = await Note.findOne({ _id: id, user: userId });
  if (!note) throw createHttpError("Note not found", 404);
  return note;
};

export const getNotes = asyncHandler(async (req, res) => {
  const { search = "", tag, category, archived, sort = "latest" } = req.query;
  const query = { user: req.user._id };

  if (archived === "true") query.archived = true;
  if (archived === "false") query.archived = false;
  if (tag) query.tags = String(tag).toLowerCase();
  if (category) query.category = category;
  if (search) query.$text = { $search: search };

  const sortMap = {
    latest: { pinned: -1, updatedAt: -1 },
    oldest: { updatedAt: 1 },
    archived: { archived: -1, updatedAt: -1 }
  };

  const notes = await Note.find(query).sort(sortMap[sort] || sortMap.latest);
  sendSuccess(res, { notes }, "Notes fetched");
});

export const createNote = asyncHandler(async (req, res) => {
  const payload = parseNotePayload(req.body);
  const note = await Note.create({ ...payload, user: req.user._id });
  sendSuccess(res, { note }, "Note created", 201);
});

export const updateNote = asyncHandler(async (req, res) => {
  const note = await findOwnedNote(req.params.id, req.user._id);
  const payload = parseNotePayload({ ...note.toObject(), ...req.body });

  note.title = payload.title;
  note.content = payload.content;
  note.tags = payload.tags;
  note.category = payload.category;
  await note.save();

  sendSuccess(res, { note }, "Note updated");
});

export const deleteNote = asyncHandler(async (req, res) => {
  const note = await findOwnedNote(req.params.id, req.user._id);
  await note.deleteOne();
  sendSuccess(res, { id: req.params.id }, "Note deleted");
});

export const archiveNote = asyncHandler(async (req, res) => {
  const note = await findOwnedNote(req.params.id, req.user._id);
  note.archived = typeof req.body.archived === "boolean" ? req.body.archived : !note.archived;
  await note.save();
  sendSuccess(res, { note }, note.archived ? "Note archived" : "Note restored");
});

export const pinNote = asyncHandler(async (req, res) => {
  const note = await findOwnedNote(req.params.id, req.user._id);
  note.pinned = typeof req.body.pinned === "boolean" ? req.body.pinned : !note.pinned;
  await note.save();
  sendSuccess(res, { note }, note.pinned ? "Note pinned" : "Note unpinned");
});

export const shareNote = asyncHandler(async (req, res) => {
  const note = await findOwnedNote(req.params.id, req.user._id);
  note.isPublic = typeof req.body.isPublic === "boolean" ? req.body.isPublic : !note.isPublic;
  if (note.isPublic) note.ensureShareId();
  await note.save();
  sendSuccess(res, { note, shareUrl: note.isPublic ? `/share/${note.shareId}` : null }, "Share settings updated");
});
