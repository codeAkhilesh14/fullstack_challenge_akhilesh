import asyncHandler from "express-async-handler";
import { Note } from "../models/Note.js";
import { sendSuccess } from "../utils/apiResponse.js";

export const getStats = asyncHandler(async (req, res) => {
  const user = req.user._id;
  const [totalNotes, archivedNotes, recentNotes, tagRows, weeklyRows, aiRows] = await Promise.all([
    Note.countDocuments({ user }),
    Note.countDocuments({ user, archived: true }),
    Note.find({ user }).sort({ updatedAt: -1 }).limit(5).select("title updatedAt category pinned"),
    Note.aggregate([
      { $match: { user } },
      { $unwind: "$tags" },
      { $group: { _id: "$tags", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 8 }
    ]),
    Note.aggregate([
      { $match: { user, updatedAt: { $gte: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000) } } },
      { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$updatedAt" } }, edits: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]),
    Note.aggregate([
      { $match: { user } },
      {
        $group: {
          _id: null,
          analyze: { $sum: "$aiUsage.analyze" },
          improve: { $sum: "$aiUsage.improve" },
          bullets: { $sum: "$aiUsage.bullets" }
        }
      }
    ])
  ]);

  const aiUsage = aiRows[0] || { analyze: 0, improve: 0, bullets: 0 };
  const activeNotes = totalNotes - archivedNotes;

  sendSuccess(res, {
    totalNotes,
    archivedNotes,
    activeNotes,
    recentNotes,
    mostUsedTags: tagRows.map((row) => ({ tag: row._id, count: row.count })),
    weeklyActivity: weeklyRows.map((row) => ({ date: row._id, edits: row.edits })),
    aiUsage,
    insights: [
      `${activeNotes} active notes in your workspace`,
      `${archivedNotes} notes archived for later`,
      `${aiUsage.analyze + aiUsage.improve + aiUsage.bullets} AI actions used`
    ]
  });
});
