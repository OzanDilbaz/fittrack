export default function SetRow({ index, setItem, unit, onChange, onRemove }) {
  return (
    <div className="set-grid">
      <div style={{ textAlign: 'center', fontWeight: 700 }}>{index + 1}</div>
      <input
        type="number"
        min="1"
        className="input"
        value={setItem.reps}
        onChange={(e) => onChange('reps', e.target.value)}
        placeholder="Reps"
      />
      <input
        type="number"
        min="0"
        step="0.5"
        className="input"
        value={setItem.weight}
        onChange={(e) => onChange('weight', e.target.value)}
        placeholder={unit}
      />
      <button
        type="button"
        className="btn btn-sm btn-ghost"
        onClick={onRemove}
        title="Remove set"
      >
        ×
      </button>
    </div>
  );
}