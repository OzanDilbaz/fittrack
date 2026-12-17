import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDebounce } from '../hooks/useDebounce';
import { useFetch } from '../hooks/useFetch';
import MuscleFilter from '../components/MuscleFilter';
import ExerciseCard from '../components/ExerciseCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function ExerciseLibraryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const muscle = searchParams.get('muscle') || 'All';
  const [query, setQuery] = useState('');
  const debouncedQ = useDebounce(query, 300);

  const apiParams = new URLSearchParams();
  if (muscle !== 'All') apiParams.set('muscle', muscle);
  if (debouncedQ) apiParams.set('q', debouncedQ);

  const { data, loading, error } = useFetch(`/exercises?${apiParams.toString()}`, [muscle, debouncedQ]);

  function handleSelectMuscle(nextMuscle) {
    if (nextMuscle === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ muscle: nextMuscle });
    }
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Exercise Library</h1>
      </div>

      <input
        className="input"
        placeholder="Search exercise..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <MuscleFilter selected={muscle} onSelect={handleSelectMuscle} />
      <ErrorMessage message={error} />

      {loading ? (
        <Loader />
      ) : data?.exercises?.length ? (
        data.exercises.map((ex) => <ExerciseCard key={ex.id} exercise={ex} />)
      ) : (
        <div className="card muted">No exercises match your filter.</div>
      )}
    </div>
  );
}