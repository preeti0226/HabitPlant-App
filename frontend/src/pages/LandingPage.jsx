import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function LandingPage() {
  return (
    <>
      <Navbar variant="landing" />

      <main
        className="hero"
        style={{
          textAlign: 'center',
          maxWidth: '780px',
          margin: '5rem auto',
          padding: '0 1.5rem',
        }}
      >
        <div
          className="hero-tag"
          style={{
            display: 'inline-block',
            padding: '0.35rem 0.95rem',
            background: 'rgba(52, 211, 153, 0.15)',
            border: '1px solid rgba(52, 211, 153, 0.35)',
            borderRadius: '30px',
            color: '#34d399',
            fontSize: '0.85rem',
            fontWeight: 700,
            marginBottom: '1.25rem',
          }}
        >
          🌱 21-Day Habit Journey
        </div>

        <h1
          style={{
            fontSize: '2.8rem',
            fontWeight: 800,
            lineHeight: 1.2,
            marginBottom: '1.25rem',
          }}
        >
          HabitPlant – Grow Better Habits in 21 Days
        </h1>

        <p
          style={{
            fontSize: '1.15rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            marginBottom: '2.25rem',
          }}
        >
          It takes 21 successful days to form a permanent habit. Nurture your daily routine, watch
          your virtual plant blossom through 5 stages, and achieve your goals with HabitPlant.
        </p>

        <div
          style={{
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <Link
            to="/register"
            className="btn btn-primary"
            style={{ padding: '0.85rem 2rem', fontSize: '1.05rem' }}
          >
            Start Your 21-Day Journey 🌱
          </Link>
          <Link
            to="/login"
            className="btn btn-secondary"
            style={{ padding: '0.85rem 2rem', fontSize: '1.05rem' }}
          >
            Log In to Dashboard
          </Link>
        </div>
      </main>

      <footer>&copy; 2026 HabitPlant. Grow Better Habits Every Day. 🌱</footer>
    </>
  );
}
