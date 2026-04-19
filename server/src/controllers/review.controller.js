import { Review } from "../models/Review.js";
import { Movie } from "../models/Movie.js";

const refreshMovieRating = async (movieId) => {
  const stats = await Review.aggregate([
    { $match: { movie: movieId } },
    { $group: { _id: "$movie", avg: { $avg: "$rating" }, count: { $sum: 1 } } },
  ]);

  const avg = stats[0]?.avg || 0;
  const count = stats[0]?.count || 0;
  await Movie.findByIdAndUpdate(movieId, { averageRating: Number(avg.toFixed(2)), ratingsCount: count });
};

export const createReview = async (req, res, next) => {
  try {
    const review = await Review.create({
      user: req.user.id,
      movie: req.params.id,
      rating: req.body.rating,
      comment: req.body.comment,
    });
    await refreshMovieRating(review.movie);
    res.status(201).json({ data: review });
  } catch (error) {
    next(error);
  }
};

export const getMovieReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ movie: req.params.id }).populate("user", "name").sort({ createdAt: -1 });
    res.json({ data: reviews });
  } catch (error) {
    next(error);
  }
};
