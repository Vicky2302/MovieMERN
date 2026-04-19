import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await register(form);
      navigate("/movies");
    } catch (e) {
      setError(e?.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth">
      <div className="auth__card">
        <h1>Create account</h1>
        <p className="auth__subtitle">Start curating your taste in movies.</p>

        {error ? <div className="alert alert--error">{error}</div> : null}

        <form onSubmit={onSubmit} className="form-section">
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
        />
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
          {loading ? "Creating..." : "Sign up"}
        </button>
      </form>
        <p className="auth__hint">
          Already have an account?{" "}
          <a href="/login" className="link">
            Sign in
          </a>
        </p>
      </div>
    </section>
  );
};

export default RegisterPage;
