import mongoose from "mongoose";

const interactionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    movie: { type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true, index: true },
    type: {
      type: String,
      enum: ["view", "click", "like", "watchlist_add", "rate"],
      required: true,
      index: true,
    },
    value: { type: Number, default: 1 },
  },
  { timestamps: true }
);

export const Interaction = mongoose.model("Interaction", interactionSchema);
