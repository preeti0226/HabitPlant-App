import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ variant = 'public', onOpenProfile, onOpenAchievements }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to={user ? '/dashboard' : '/'} className="logo">
        <div className="logo-icon">🌱</div>
        HabitPlant
      </Link>

      <div className="nav-links">
        <button className="theme-toggle-btn" onClick={toggleTheme} type="button">
          {theme === 'light'
            ? variant === 'landing'
              ? '🌞 Light Mode'
              : '🌞 Light'
            : variant === 'landing'
              ? '🌙 Dark Mode'
              : '🌙 Dark'}
        </button>

        {variant === 'dashboard' && user ? (
          <>
            <button
              className="user-avatar-btn"
              onClick={onOpenProfile}
              title="Your Profile & Avatar"
              type="button"
            >
              {user.avatar || '🐻'}
            </button>
            <button
              className="btn btn-secondary"
              onClick={onOpenAchievements}
              type="button"
            >
              🏆 Badges
            </button>
            <button className="btn btn-danger" onClick={handleLogout} type="button">
              Log Out
            </button>
          </>
        ) : user && variant === 'landing' ? (
          <Link to="/dashboard" className="btn btn-primary">
            Go to Dashboard 🌱
          </Link>
        ) : variant === 'login' ? (
          <Link to="/register" className="btn btn-primary">
            Sign Up 🌱
          </Link>
        ) : variant === 'register' ? (
          <Link to="/login" className="btn btn-secondary">
            Log In
          </Link>
        ) : (
          <>
            <Link to="/login" className="btn btn-secondary">
              Log In
            </Link>
            <Link to="/register" className="btn btn-primary">
              Get Started 🌱
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
