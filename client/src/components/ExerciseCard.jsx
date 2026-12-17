import { Link } from 'react-router-dom';

export default function ExerciseCard({ exercise }) {
  return (
    <Link to={`/exercises/${exercise.id}`} className="list-item">
      <div>
        <div style={{ fontWeight: 700 }}>{exercise.name}</div>
        <div className="muted" style={{ fontSize: '0.84rem' }}>
          {exercise.description.slice(0, 90)}
          {exercise.description.length > 90 ? '...' : ''}
        </div>
      </div>
      <span className="muted" style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
        {exercise.muscle} →
      </span>
    </Link>
  );
}