import { Router } from "express";
import { analyze, bullets, improve } from "../controllers/aiController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);
router.post("/analyze/:id", analyze);
router.post("/improve/:id", improve);
router.post("/bullets/:id", bullets);

export default router;
