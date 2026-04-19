import { Router } from "express";
import { getMovieById, getMovies } from "../controllers/movie.controller.js";
import { createReview, getMovieReviews } from "../controllers/review.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", getMovies);
router.get("/:id", getMovieById);
router.get("/:id/reviews", getMovieReviews);
router.post("/:id/reviews", protect, createReview);

export default router;
