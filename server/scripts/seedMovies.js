import { env } from "../src/config/env.js";
import { connectDB } from "../src/config/db.js";
import { Movie } from "../src/models/Movie.js";

const getArgValue = (name, fallback) => {
  const idx = process.argv.indexOf(`--${name}`);
  if (idx === -1) return fallback;
  const v = process.argv[idx + 1];
  return v ? v : fallback;
};

const sample = (arr) => arr[Math.floor(Math.random() * arr.length)];

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const genresPool = [
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Crime",
  "Drama",
  "Fantasy",
  "Horror",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Thriller",
  "War",
];

const adjectives = [
  "Neon",
  "Silent",
  "Golden",
  "Quantum",
  "Midnight",
  "Shadow",
  "Crystal",
  "Velvet",
  "Iron",
  "Eternal",
  "Solar",
  "Hidden",
  "Brutal",
];

const nouns = [
  "Kingdom",
  "Signal",
  "Empire",
  "Revenge",
  "Legacy",
  "Awakening",
  "Chronicles",
  "Odyssey",
  "Labyrinth",
  "Vortex",
  "Pursuit",
  "Guardian",
  "Prophecy",
];

const makeTitle = (i, year) => {
  const a = sample(adjectives);
  const n = sample(nouns);
  const s = i % 7 === 0 ? "Saga" : i % 11 === 0 ? "Rising" : "";
  const maybeYear = i % 13 === 0 ? ` ${year}` : "";
  return `${a} ${n}${s ? ` ${s}` : ""}${maybeYear}`.trim();
};

const makeOverview = (title, year, genres) => {
  const g1 = genres[0] || "Drama";
  const g2 = genres[1] || "Thriller";
  return (
    `${title} (Year: ${year}) is a ${g1.toLowerCase()} story with ${g2.toLowerCase()} twists. ` +
    "When a familiar path turns unexpected, every choice carries a consequence. " +
    "Expect momentum, tension, and a finale that lingers long after the credits."
  );
};

const seed = async () => {
  if (!env.mongoUri) throw new Error("MONGO_URI is missing");

  const count = Number(getArgValue("count", "160"));
  const startYear = Number(getArgValue("startYear", "2000"));
  const endYear = Number(getArgValue("endYear", "2026"));
  const shouldClear = process.argv.includes("--clear");

  if (!Number.isFinite(count) || count <= 0) throw new Error("--count must be > 0");
  if (!Number.isFinite(startYear) || !Number.isFinite(endYear) || startYear > endYear) {
    throw new Error("Invalid year range. Use --startYear <= --endYear");
  }

  await connectDB();

  if (shouldClear) {
    await Movie.deleteMany({});
    console.log("Cleared existing movies.");
  }

  const movies = [];
  for (let i = 0; i < count; i += 1) {
    const releaseYear = randInt(startYear, endYear);
    const genreCount = randInt(1, 3);
    const genres = Array.from({ length: genreCount }, () => sample(genresPool));

    const uniqueGenres = Array.from(new Set(genres));

    const title = makeTitle(i, releaseYear);
    const averageRating = Number((Math.random() * 8.8 + 1.0).toFixed(1));
    const ratingsCount = randInt(50, 4000);

    const posterSeed = `${title}-${releaseYear}`.replace(/\s+/g, "-").toLowerCase();
    const posterUrl = `https://picsum.photos/seed/${encodeURIComponent(posterSeed)}/500/750`;

    movies.push({
      title,
      overview: makeOverview(title, releaseYear, uniqueGenres),
      genres: uniqueGenres,
      releaseYear,
      averageRating,
      ratingsCount,
      posterUrl,
    });
  }

  const inserted = await Movie.insertMany(movies, { ordered: false });
  console.log(`Inserted ${inserted.length} movies into the catalog.`);

  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

