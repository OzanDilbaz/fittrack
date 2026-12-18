import { useState } from 'react';

export default function WeightForm({ unit = 'kg', onSubmit, submitting }) {
  const [weight, setWeight] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));

  async function handleSubmit(e) {
    e.preventDefault();
    if (!weight) return;
    await onSubmit({ weight: Number(weight), date });
    setWeight('');
  }

  return (
    <form onSubmit={handleSubmit} className="row" style={{ marginBottom: '1rem' }}>
      <input
        type="number"
        step="0.1"
        min="20"
        className="input"
        style={{ flex: '1 1 130px' }}
        placeholder={`Weight (${unit})`}
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        required
      />
      <input
        type="date"
        className="input"
        style={{ flex: '1 1 150px' }}
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />
      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add'}
      </button>
    </form>
  );
}