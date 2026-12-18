import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { toDisplay, formatVolume, formatShortDate } from '../utils/units';
import StatCard from '../components/StatCard';
import ProgressChart from '../components/ProgressChart';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function DashboardPage() {
  const { user } = useAuth();
  const unit = user?.unit || 'kg';
  const { data, loading, error } = useFetch('/stats/dashboard');

  if (loading) return <div className="container"><Loader /></div>;

  const weightPoints = data?.weightLast30Days || [];
  const labels = weightPoints.map((p) => formatShortDate(p.date));
  const values = weightPoints.map((p) => toDisplay(p.weight, unit));

  return (
    <div className="container">
      <div className="page-header">
        <h1>Hi, {user?.name} 👋</h1>
        <Link to="/workouts/new" className="btn btn-primary">
          + Start workout
        </Link>
      </div>

      <ErrorMessage message={error} />

      <div className="stats-grid">
        <StatCard value={data?.workoutsThisWeek ?? 0} label="Workouts this week" />
        <StatCard
          value={data?.currentWeight ? toDisplay(data.currentWeight, unit) : '—'}
          label={`${unit} now`}
        />
        <StatCard value={formatVolume(data?.totalVolume || 0, unit)} label="Total Volume" />
      </div>

      <div className="card">
        <div className="section-title">Body Weight — Last 30 Days</div>
        <ProgressChart
          labels={labels}
          values={values}
          label="Body Weight"
          color="#b91c1c"
          unit={unit}
        />
      </div>

      <div className="card">
        <div className="section-title">Latest Personal Records 🏆</div>
        {data?.latestPRs?.length ? (
          data.latestPRs.map((pr) => (
            <div key={pr.exerciseName} className="list-item">
              <span>{pr.exerciseName}</span>
              <strong>
                {toDisplay(pr.weight, unit)} {unit} × {pr.reps}
              </strong>
            </div>
          ))
        ) : (
          <p className="muted">Log your first workout to track personal records automatically.</p>
        )}
      </div>
    </div>
  );
}