import mongoose from "mongoose";
import { Interaction } from "../models/Interaction.js";
import { Movie } from "../models/Movie.js";
import { User } from "../models/User.js";

export const createInteraction = async (req, res, next) => {
  try {
    const interaction = await Interaction.create({
      user: req.user.id,
      movie: req.body.movieId,
      type: req.body.type,
      value: req.body.value || 1,
    });
    res.status(201).json({ data: interaction });
  } catch (error) {
    next(error);
  }
};

export const getMyRecommendations = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).lean();
    const viewed = await Interaction.distinct("movie", { user: req.user.id });
    const viewedSet = viewed.map((id) => new mongoose.Types.ObjectId(id));

    const query = {
      _id: { $nin: viewedSet },
    };

    if (user?.preferredGenres?.length) {
      query.genres = { $in: user.preferredGenres };
    }

    const movies = await Movie.find(query).sort({ averageRating: -1, ratingsCount: -1 }).limit(20);
    res.json({ data: movies });
  } catch (error) {
    next(error);
  }
};

export const getByPreferences = async (req, res, next) => {
  try {
    const {
      primaryGenre,
      mood,
      era,
      pace,
      minRating,
    } = req.body;

    const query = {};

    if (primaryGenre) {
      const trimmed = String(primaryGenre).trim();
      if (trimmed) {
        const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        query.genres = { $regex: new RegExp(escaped, "i") };
      }
    }

    if (minRating) {
      const parsed = Number(minRating);
      if (Number.isFinite(parsed)) query.averageRating = { $gte: parsed };
    }

    if (era) {
      const ranges = {
        "2000-2005": { from: 2000, to: 2005 },
        "2006-2010": { from: 2006, to: 2010 },
        "2011-2015": { from: 2011, to: 2015 },
        "2016-2020": { from: 2016, to: 2020 },
        "2021-2026": { from: 2021, to: 2026 },
      };
      const selected = ranges[era];
      if (selected) {
        query.releaseYear = { $gte: selected.from, $lte: selected.to };
      }
    }

    let sort = { averageRating: -1, ratingsCount: -1 };
    if (pace === "fast") {
      sort = { ratingsCount: -1, averageRating: -1 };
    } else if (pace === "slow") {
      sort = { averageRating: -1, releaseYear: 1 };
    }

    let limit = 20;
    if (mood === "relaxed") {
      limit = 12;
    } else if (mood === "intense") {
      limit = 30;
    }

    let movies = await Movie.find(query).sort(sort).limit(limit);

    // Fallback: if the user entered a niche/typo genre or very high minRating, relax constraints.
    if (movies.length === 0) {
      const relaxedQuery = { ...query };
      delete relaxedQuery.genres;
      movies = await Movie.find(relaxedQuery).sort(sort).limit(limit);
    }
    if (movies.length === 0) {
      const relaxedQuery = { ...query };
      delete relaxedQuery.genres;
      delete relaxedQuery.averageRating;
      movies = await Movie.find(relaxedQuery).sort({ averageRating: -1, ratingsCount: -1 }).limit(limit);
    }

    res.json({ data: movies });
  } catch (error) {
    next(error);
  }
};
