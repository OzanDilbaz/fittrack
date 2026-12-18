import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { toDisplay, toKg, calcBMI, bmiCategory } from '../utils/units';
import ErrorMessage from '../components/ErrorMessage';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { data: weightsData } = useFetch('/weights');

  const [name, setName] = useState(user?.name || '');
  const [heightCm, setHeightCm] = useState(user?.heightCm || 175);
  const [unit, setUnit] = useState(user?.unit || 'kg');
  const [goalDisplay, setGoalDisplay] = useState(toDisplay(user?.goalWeight || 75, user?.unit || 'kg'));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    if (!user) return;
    setName(user.name);
    setHeightCm(user.heightCm);
    setUnit(user.unit);
    setGoalDisplay(toDisplay(user.goalWeight, user.unit));
  }, [user]);

  function handleUnitChange(nextUnit) {
    const currentKg = toKg(goalDisplay, unit);
    setUnit(nextUnit);
    setGoalDisplay(toDisplay(currentKg, nextUnit));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSavedMsg('');
    setSaving(true);
    try {
      await updateProfile({
        name,
        heightCm: Number(heightCm),
        goalWeight: toKg(goalDisplay, unit),
        unit
      });
      setSavedMsg('Profile settings saved.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const latestWeightKg = weightsData?.entries?.[0]?.weight ?? null;
  const bmi = calcBMI(latestWeightKg, Number(heightCm));

  return (
    <div className="container">
      <div className="page-header">
        <h1>Profile & Settings</h1>
      </div>

      <div className="card">
        <ErrorMessage message={error} />
        {savedMsg && (
          <div style={{ color: 'var(--success)', fontWeight: 600, marginBottom: '0.75rem' }}>
            {savedMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div className="row">
            <div className="form-group" style={{ flex: '1 1 160px' }}>
              <label>Height (cm)</label>
              <input
                type="number"
                className="input"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                required
              />
            </div>

            <div className="form-group" style={{ flex: '1 1 160px' }}>
              <label>Goal Weight ({unit})</label>
              <input
                type="number"
                step="0.1"
                className="input"
                value={goalDisplay}
                onChange={(e) => setGoalDisplay(e.target.value)}
                required
              />
            </div>

            <div className="form-group" style={{ flex: '1 1 140px' }}>
              <label>Preferred Unit</label>
              <select className="select" value={unit} onChange={(e) => handleUnitChange(e.target.value)}>
                <option value="kg">Kilograms (kg)</option>
                <option value="lb">Pounds (lb)</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>

      <div className="card">
        <div className="section-title">BMI Summary</div>
        <p>
          Current Weight:{' '}
          <strong>
            {latestWeightKg ? `${toDisplay(latestWeightKg, unit)} ${unit}` : 'No entry yet'}
          </strong>
        </p>
        <p>
          Calculated BMI: <strong>{bmi ?? '—'}</strong> ({bmiCategory(bmi)})
        </p>
      </div>
    </div>
  );
}