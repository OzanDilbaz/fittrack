import { useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { useFetch } from '../hooks/useFetch';
import MuscleFilter from './MuscleFilter';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';

export default function ExercisePicker({ onPick, onClose }) {
  const [query, setQuery] = useState('');
  const [muscle, setMuscle] = useState('All');
  const debouncedQ = useDebounce(query, 250);

  const params = new URLSearchParams();
  if (muscle !== 'All') params.set('muscle', muscle);
  if (debouncedQ) params.set('q', debouncedQ);

  const { data, loading, error } = useFetch(`/exercises?${params.toString()}`, [muscle, debouncedQ]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="row-between" style={{ marginBottom: '0.75rem' }}>
          <h3>Pick an Exercise</h3>
          <button type="button" className="btn btn-sm btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>

        <input
          className="input"
          placeholder="Search exercise..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <MuscleFilter selected={muscle} onSelect={setMuscle} />

        <ErrorMessage message={error} />
        {loading ? (
          <Loader />
        ) : (
          (data?.exercises || []).map((ex) => (
            <button
              key={ex.id}
              type="button"
              className="list-item"
              style={{ width: '100%', textAlign: 'left', cursor: 'pointer' }}
              onClick={() => onPick(ex)}
            >
              <span style={{ fontWeight: 600 }}>{ex.name}</span>
              <span className="muted">{ex.muscle}</span>
            </button>
          ))
        )}
      </div>
    </div>
  );
}