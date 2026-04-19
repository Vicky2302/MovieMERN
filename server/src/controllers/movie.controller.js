import { Movie } from "../models/Movie.js";

export const getMovies = async (req, res, next) => {
  try {
    const { search, genre, minRating, year, page = 1, limit = 12 } = req.query;
    const query = {};

    if (search) query.$text = { $search: search };
    if (genre) query.genres = genre;
    if (minRating) query.averageRating = { $gte: Number(minRating) };
    if (year) query.releaseYear = Number(year);

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Movie.find(query).sort({ averageRating: -1, createdAt: -1 }).skip(skip).limit(Number(limit)),
      Movie.countDocuments(query),
    ]);

    res.json({ data: items, meta: { total, page: Number(page), limit: Number(limit) } });
  } catch (error) {
    next(error);
  }
};

export const getMovieById = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: "Movie not found" });
    res.json({ data: movie });
  } catch (error) {
    next(error);
  }
};
