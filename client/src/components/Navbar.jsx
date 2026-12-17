import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to={user ? '/dashboard' : '/'} className="brand">
          <span>💪</span>
          <span>FitTrack</span>
        </Link>

        <nav className="nav-links">
          {user ? (
            <>
              <NavLink to="/dashboard" className="nav-link">Dash</NavLink>
              <NavLink to="/workouts" className="nav-link">Workouts</NavLink>
              <NavLink to="/exercises" className="nav-link">Exercises</NavLink>
              <NavLink to="/weight" className="nav-link">Weight</NavLink>
              <NavLink to="/profile" className="nav-link">Profile</NavLink>
              <ThemeToggle />
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-sm btn-primary"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <ThemeToggle />
              <NavLink to="/login" className="nav-link">Login</NavLink>
              <NavLink to="/register" className="btn btn-sm btn-primary">Register</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}