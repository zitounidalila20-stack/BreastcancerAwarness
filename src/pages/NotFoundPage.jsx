import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export default function NotFoundPage() {
  const { t } = useApp();

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '600px', textAlign: 'center' }}>
        <div className="card" style={{ padding: 'clamp(2rem, 5vw, 3.5rem)' }}>
          <span className="eyebrow" style={{ marginBottom: '1rem' }}>
            {t.notFound.code}
          </span>
          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
              marginBottom: '0.75rem',
            }}
          >
            {t.notFound.title}
          </h1>
          <p
            style={{
              color: 'var(--text-secondary)',
              marginBottom: '1.75rem',
            }}
          >
            {t.notFound.description}
          </p>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>{t.notFound.homeCta}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
