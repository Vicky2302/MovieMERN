import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await login(form);
      navigate("/movies");
    } catch (e) {
      setError(e?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth">
      <div className="auth__card">
        <h1>Welcome back</h1>
        <p className="auth__subtitle">Sign in to get personalized recommendations.</p>

        {error ? <div className="alert alert--error">{error}</div> : null}

        <form onSubmit={onSubmit} className="form-section">
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
        />
        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
        <p className="auth__hint">
          New here?{" "}
          <a href="/register" className="link">
            Create an account
          </a>
        </p>
      </div>
    </section>
  );
};

export default LoginPage;
