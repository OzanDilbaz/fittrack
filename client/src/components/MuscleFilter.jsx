const MUSCLES = ['All', 'Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'];

export default function MuscleFilter({ selected, onSelect }) {
  return (
    <div className="chips">
      {MUSCLES.map((m) => (
        <button
          key={m}
          type="button"
          className={`chip ${selected === m ? 'active' : ''}`}
          onClick={() => onSelect(m)}
        >
          {m}
        </button>
      ))}
    </div>
  );
}