import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { toDisplay, formatShortDate } from '../utils/units';
import ProgressChart from '../components/ProgressChart';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function ExerciseDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const unit = user?.unit || 'kg';

  const exFetch = useFetch(`/exercises/${id}`, [id]);
  const statsFetch = useFetch(`/stats/exercise/${id}`, [id]);

  if (exFetch.loading || statsFetch.loading) {
    return <div className="container"><Loader /></div>;
  }

  const exercise = exFetch.data?.exercise;
  const points = statsFetch.data?.points || [];

  return (
    <div className="container">
      <Link to="/exercises" className="btn btn-sm btn-ghost" style={{ marginBottom: '0.75rem' }}>
        ← Back to Library
      </Link>

      <ErrorMessage message={exFetch.error || statsFetch.error} />

      {exercise && (
        <div className="card">
          <div className="row-between">
            <h1>{exercise.name}</h1>
            <span className="chip active">{exercise.muscle}</span>
          </div>
          <p className="muted" style={{ marginTop: '0.65rem' }}>{exercise.description}</p>
        </div>
      )}

      <div className="card">
        <div className="section-title">My Progress (Max Weight per Session)</div>
        <ProgressChart
          labels={points.map((p) => formatShortDate(p.date))}
          values={points.map((p) => toDisplay(p.maxWeight, unit))}
          label={exercise?.name || 'Max Weight'}
          color="#2563eb"
          unit={unit}
        />
      </div>
    </div>
  );
}