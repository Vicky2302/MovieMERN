import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar__left">
        <Link to="/" className="brand">
          MovieMERN
        </Link>
      </div>
      <div className="navbar__right">
        <Link to="/recommendations">Recommendations</Link>
        {isAuthenticated ? (
          <>
            {user?.name ? <span className="nav-user">Hi, {user.name}</span> : null}
            <button type="button" className="nav-button" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
