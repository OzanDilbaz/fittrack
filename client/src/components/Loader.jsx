export default function Loader({ text = 'Loading...' }) {
  return <div className="card muted" style={{ textAlign: 'center' }}>{text}</div>;
}