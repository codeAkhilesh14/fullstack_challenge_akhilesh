import { Router } from "express";
import { getPublicNote } from "../controllers/publicController.js";

const router = Router();

router.get("/:shareId", getPublicNote);

export default router;
