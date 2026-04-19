import { Router } from "express";
import authRoutes from "./auth.routes.js";
import movieRoutes from "./movie.routes.js";
import recommendationRoutes from "./recommendation.routes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/movies", movieRoutes);
router.use("/recommendations", recommendationRoutes);

export default router;
