import { Router } from "express";
import {
  archiveNote,
  createNote,
  deleteNote,
  getNotes,
  pinNote,
  shareNote,
  updateNote
} from "../controllers/noteController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);
router.route("/").get(getNotes).post(createNote);
router.route("/:id").patch(updateNote).delete(deleteNote);
router.patch("/:id/archive", archiveNote);
router.patch("/:id/pin", pinNote);
router.post("/:id/share", shareNote);

export default router;
