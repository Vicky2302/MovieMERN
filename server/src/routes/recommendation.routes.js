import { Router } from "express";
import {
  createInteraction,
  getByPreferences,
  getMyRecommendations,
} from "../controllers/recommendation.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/me", protect, getMyRecommendations);
router.post("/interactions", protect, createInteraction);
router.post("/preferences", getByPreferences);

export default router;
