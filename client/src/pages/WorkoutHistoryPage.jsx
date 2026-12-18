import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { api } from '../api/client';
import WorkoutCard from '../components/WorkoutCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function WorkoutHistoryPage() {
  const { user } = useAuth();
  const { data, loading, error, refetch } = useFetch('/workouts');

  async function handleDelete(id) {
    if (!window.confirm('Delete this workout?')) return;
    await api.delete(`/workouts/${id}`);
    refetch();
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Workout History</h1>
        <Link to="/workouts/new" className="btn btn-primary">
          + New Workout
        </Link>
      </div>

      <ErrorMessage message={error} />
      {loading ? (
        <Loader />
      ) : data?.workouts?.length ? (
        data.workouts.map((w) => (
          <WorkoutCard key={w._id} workout={w} unit={user?.unit} onDelete={handleDelete} />
        ))
      ) : (
        <div className="card muted">No workouts logged yet. Start your first session!</div>
      )}
    </div>
  );
}