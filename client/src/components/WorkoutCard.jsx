import { Link } from 'react-router-dom';
import { formatShortDate, formatVolume } from '../utils/units';

export default function WorkoutCard({ workout, unit = 'kg', onDelete }) {
  const totalVolKg = workout.exercises.reduce(
    (sum, ex) => sum + ex.sets.reduce((s, set) => s + set.reps * set.weight, 0),
    0
  );

  return (
    <div className="list-item">
      <div>
        <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{workout.name}</div>
        <div className="muted">
          {formatShortDate(workout.date)} · {workout.exercises.length} exercises ·{' '}
          {formatVolume(totalVolKg, unit)}
        </div>
        {workout.note && <div className="muted" style={{ marginTop: '0.25rem' }}>{workout.note}</div>}
      </div>
      <div className="row">
        <Link to={`/workouts/${workout._id}`} className="btn btn-sm btn-ghost">
          Edit
        </Link>
        <button
          type="button"
          className="btn btn-sm btn-outline"
          onClick={() => onDelete(workout._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}