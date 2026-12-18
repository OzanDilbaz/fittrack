import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { api } from '../api/client';
import { toDisplay, toKg, calcBMI, formatShortDate } from '../utils/units';
import WeightForm from '../components/WeightForm';
import ProgressChart from '../components/ProgressChart';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function WeightPage() {
  const { user } = useAuth();
  const unit = user?.unit || 'kg';
  const { data, loading, error, refetch } = useFetch('/weights');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  async function handleAdd({ weight, date }) {
    setFormError('');
    setSubmitting(true);
    try {
      await api.post('/weights', { weight: toKg(weight, unit), date });
      refetch();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    await api.delete(`/weights/${id}`);
    refetch();
  }

  const entries = data?.entries || [];
  const chronological = [...entries].reverse();
  const latestKg = entries[0]?.weight ?? null;
  const startKg = chronological[0]?.weight ?? null;
  const goalKg = user?.goalWeight ?? 75;
  const bmi = calcBMI(latestKg, user?.heightCm);

  let diffText = 'Add your first weight entry';
  let progressPct = 0;
  if (latestKg !== null) {
    const diff = Math.abs(latestKg - goalKg);
    diffText =
      diff < 0.1
        ? 'Goal reached!'
        : `${toDisplay(diff, unit)} ${unit} to go`;

    const totalDist = Math.abs(startKg - goalKg);
    if (totalDist > 0) {
      progressPct = Math.max(0, Math.min(100, ((totalDist - diff) / totalDist) * 100));
    } else if (diff < 0.1) {
      progressPct = 100;
    }
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Body Weight Tracker</h1>
      </div>

      <ErrorMessage message={error || formError} />

      <div className="card">
        <WeightForm unit={unit} onSubmit={handleAdd} submitting={submitting} />

        <ProgressChart
          labels={chronological.map((e) => formatShortDate(e.date))}
          values={chronological.map((e) => toDisplay(e.weight, unit))}
          label="Body Weight"
          color="#b91c1c"
          goalValue={toDisplay(goalKg, unit)}
          unit={unit}
        />

        <div style={{ marginTop: '0.85rem', fontSize: '0.92rem' }}>
          Goal: <strong>{toDisplay(goalKg, unit)} {unit}</strong> ·{' '}
          <strong>{diffText}</strong> · BMI <strong>{bmi ?? '—'}</strong>
        </div>
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        entries.map((entry) => (
          <div key={entry._id} className="list-item">
            <span>
              {formatShortDate(entry.date)} ·{' '}
              <strong>
                {toDisplay(entry.weight, unit)} {unit}
              </strong>
            </span>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={() => handleDelete(entry._id)}
            >
              ×
            </button>
          </div>
        ))
      )}
    </div>
  );
}