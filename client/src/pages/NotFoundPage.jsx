import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
      <h1>404</h1>
      <p className="muted" style={{ margin: '0.5rem 0 1rem' }}>
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </div>
  );
}