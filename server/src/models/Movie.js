import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, index: "text" },
    overview: String,
    genres: [{ type: String, index: true }],
    releaseYear: { type: Number, index: true },
    averageRating: { type: Number, default: 0, index: true },
    ratingsCount: { type: Number, default: 0 },
    posterUrl: String,
  },
  { timestamps: true }
);

export const Movie = mongoose.model("Movie", movieSchema);
