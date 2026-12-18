import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LandingPage() {
  const { user } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="container">
      <div className="card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.6rem' }}>
          Track Every Lift & Every Kilogram
        </h1>
        <p className="muted" style={{ maxWidth: '560px', margin: '0 auto 1.5rem' }}>
          FitTrack gives you one clean place to log sets, monitor personal records, explore
          exercises, and visualize your body weight trend toward your goal.
        </p>
        <div className="row" style={{ justifyContent: 'center' }}>
          <Link to="/register" className="btn btn-primary">
            Get Started Free
          </Link>
          <Link to="/login" className="btn btn-outline">
            Sign In
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">🏋️</div>
          <div className="stat-label">Dynamic Workout Logger</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">📈</div>
          <div className="stat-label">Automatic PR & Charts</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">⚖️</div>
          <div className="stat-label">Goal Weight & BMI Tracker</div>
        </div>
      </div>
    </div>
  );
}