import { useState } from "react";
import axiosClient from "../api/axiosClient";
import MovieCard from "../components/MovieCard";

const initialAnswers = {
  primaryGenre: "",
  mood: "any",
  era: "2021-2026",
  pace: "medium",
  minRating: "6.5",
};

const RecommendationsPage = () => {
  const [answers, setAnswers] = useState(initialAnswers);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (field) => (event) => {
    setAnswers((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError(null);
      const payload = {
        primaryGenre: answers.primaryGenre || undefined,
        mood: answers.mood === "any" ? undefined : answers.mood,
        era: answers.era,
        pace: answers.pace,
        minRating: answers.minRating || undefined,
      };
      const { data } = await axiosClient.post("/recommendations/preferences", payload);
      setMovies(data.data);
    } catch (e) {
      setError(e?.response?.data?.message || "Failed to generate recommendations");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page">
      <header className="page__header">
        <h1>Personalized recommendations</h1>
        <p className="page__subtitle">Answer a few quick questions and we will curate a watchlist for tonight.</p>
      </header>

      <form className="form-section" onSubmit={handleSubmit}>
        <label>
          Preferred main genre
          <input
            placeholder="e.g. Action, Drama, Sci-Fi"
            value={answers.primaryGenre}
            onChange={handleChange("primaryGenre")}
          />
        </label>

        <label>
          What kind of mood are you in?
          <select value={answers.mood} onChange={handleChange("mood")}>
            <option value="any">Surprise me</option>
            <option value="relaxed">Relaxed / cozy</option>
            <option value="intense">Intense / edge of seat</option>
          </select>
        </label>

        <label>
          Which era feels right?
          <select value={answers.era} onChange={handleChange("era")}>
            <option value="2000-2005">2000 – 2005</option>
            <option value="2006-2010">2006 – 2010</option>
            <option value="2011-2015">2011 – 2015</option>
            <option value="2016-2020">2016 – 2020</option>
            <option value="2021-2026">2021 – 2026</option>
          </select>
        </label>

        <label>
          Pacing preference
          <select value={answers.pace} onChange={handleChange("pace")}>
            <option value="slow">Slow burn</option>
            <option value="medium">Balanced</option>
            <option value="fast">Fast & high energy</option>
          </select>
        </label>

        <label>
          Minimum rating
          <input
            type="number"
            step="0.1"
            min="1"
            max="10"
            value={answers.minRating}
            onChange={handleChange("minRating")}
          />
        </label>

        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Curating..." : "Show my recommendations"}
        </button>
      </form>

      {error ? <div className="alert alert--error">{error}</div> : null}

      <div className="movie-grid" aria-live="polite">
        {!loading && movies.length === 0 ? (
          <div className="empty">Fill in your preferences and we will suggest titles for you.</div>
        ) : (
          <div className="empty" style={{ textAlign: "left" }}>
            Showing {movies.length} picks
          </div>
        )}
        {movies.map((movie) => (
          <MovieCard key={movie._id} movie={movie} />
        ))}
        {loading ? (
          <>
            <div className="skeleton-card" />
            <div className="skeleton-card" />
            <div className="skeleton-card" />
          </>
        ) : null}
      </div>
    </section>
  );
};

export default RecommendationsPage;
