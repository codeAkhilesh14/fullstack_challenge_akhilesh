import mongoose from "mongoose";
import { nanoid } from "nanoid";

const noteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
      default: "Untitled note",
      maxlength: 180
    },
    content: {
      type: String,
      default: ""
    },
    tags: {
      type: [String],
      default: [],
      set: (tags) => [...new Set((tags || []).map((tag) => tag.trim().toLowerCase()).filter(Boolean))].slice(0, 12)
    },
    category: {
      type: String,
      trim: true,
      default: "General",
      maxlength: 60
    },
    archived: {
      type: Boolean,
      default: false,
      index: true
    },
    pinned: {
      type: Boolean,
      default: false,
      index: true
    },
    isPublic: {
      type: Boolean,
      default: false
    },
    shareId: {
      type: String,
      unique: true,
      sparse: true,
      index: true
    },
    aiSummary: {
      type: String,
      default: ""
    },
    aiActionItems: {
      type: [String],
      default: []
    },
    aiSuggestedTitle: {
      type: String,
      default: ""
    },
    aiUsage: {
      analyze: { type: Number, default: 0 },
      improve: { type: Number, default: 0 },
      bullets: { type: Number, default: 0 }
    }
  },
  { timestamps: true }
);

noteSchema.index({ title: "text", content: "text", tags: "text", category: "text" });

noteSchema.methods.ensureShareId = function ensureShareId() {
  if (!this.shareId) this.shareId = nanoid(12);
  return this.shareId;
};

export const Note = mongoose.model("Note", noteSchema);
